const User = require("../../models/user");
const httpStatusCode = require("../../utils/httpStatusCode");
const sendEmail = require("../../utils/sendEmail");
const OTPModel = require("../../models/otp");

const {
  createAccessToken,
  createRefreshToken,
} = require("../../utils/createToken");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

class UserController {

  async register(req, res) {
    try {
      const { name, email, password, phone, role } = req.body;

      const existUser = await User.findOne({ email });

      if (existUser) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "User already exist",
        });
      }

      const salt = await bcrypt.genSalt(10);
      const hashPassword = await bcrypt.hash(password, salt);

      const userdata = new User({
        name,
        email,
        password: hashPassword,
        phone,
        role,

      });

      if (req.file) {
        userdata.image = req.file.path;
        userdata.cloudinaryId = req.file.filename;
      }

      const result = await userdata.save();

      // Only non-admin users need verification email
      if (role !== "admin") {
        await sendEmail(req, result);
      }

      return res.status(httpStatusCode.CREATED).json({
        success: true,
        message: "User Register successfully! Verify your email.",
        data: result,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async verifyEmail(req, res) {
    try {
      const { email, otp } = req.body;

      if (!email || !otp) {
        return res.status(400).json({
          success: false,
          message: "All field required",
        });
      }

      const existUser = await User.findOne({ email });

      if (!existUser) {
        return res.status(404).json({
          success: false,
          message: "Email does not exist",
        });
      }

      if (existUser.isVerified) {
        return res.status(400).json({
          success: false,
          message: "Email already verified",
        });
      }

      const emailVerification = await OTPModel.findOne({
        userId: existUser._id,
        otp,
      });

      if (!emailVerification) {
        if (!existUser.isVerified) {
          await sendEmail(req, existUser);
          return res.status(400).json({
            success: false,
            message: "Invalid OTP, Send new OTP",
          });
        }

        return res.status(400).json({
          success: false,
          message: "Invalid OTP",
        });
      }

      const currentTime = new Date();

      const expirationTime = new Date(
        emailVerification.createdAt.getTime() + 15 * 60 * 1000,
      );

      if (currentTime > expirationTime) {
        await sendEmail(req, existUser);
        return res.status(400).json({
          success: false,
          message: "Invalid OTP, Send new OTP",
        });
      }

      existUser.isVerified = true;
      await existUser.save();

      await OTPModel.deleteMany({ userId: existUser._id });

      return res.status(200).json({
        success: true,
        message: "Email verified successfully",
      });
    } catch (error) {
      res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Unable to verify email, please try again later",
      });
    }
  }

  async resendOTP(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({
          success: false,
          message: "Email is required",
        });
      }

      const existUser = await User.findOne({ email });

      if (!existUser) {
        return res.status(404).json({
          success: false,
          message: "Email does not exist",
        });
      }

      // if (existUser.isVerified) {
      //   return res.status(400).json({
      //     status: false,
      //     message: "Email already verified",
      //   });
      // }

      await sendEmail(req, existUser);

      return res.status(200).json({
        success: true,
        message: "A new OTP has been sent to your email",
      });
    } catch (error) {
      res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Unable to verify email, please try again later",
      });
    }
  }

  async forgotPassword(req, res) {
    try {
      const { email } = req.body;

      if (!email || !email.trim()) {
        return res.status(400).json({
          success: false,
          message: "Email is required",
        });
      }

      const userEmail = email.trim().toLowerCase();

      const existUser = await User.findOne({
        email: userEmail,
      });

      if (!existUser) {
        return res.status(404).json({
          success: false,
          message: "Email does not exist",
        });
      }

      await sendEmail(req, existUser);

      return res.status(200).json({
        success: true,
        message: "Reset OTP sent successfully",
      });
    } catch (error) {
      console.error("Forgot password error:", error);

      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Unable to process your request. Please try again later.",
      });
    }
  }

  async resetPassword(req, res) {
    try {
      const { email, otp, newPassword, confirmPassword } = req.body;

      // Validate required fields
      if (!email || !otp || !newPassword || !confirmPassword) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }

      // Check password match
      if (newPassword !== confirmPassword) {
        return res.status(400).json({
          success: false,
          message: "Passwords do not match",
        });
      }

      // Find user
      const existUser = await User.findOne({
        email: email.trim().toLowerCase(),
      });

      if (!existUser) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      const emailVerification = await OTPModel.findOne({
        userId: existUser._id,
        otp,
      });

      if (!emailVerification) {
        return res.status(400).json({
          success: false,
          message: "Invalid OTP",
        });
      }

      if (emailVerification.expiry < Date.now()) {
        return res.status(400).json({
          success: false,
          message: "OTP has expired",
        });
      }

      // Hash new password
      const salt = await bcrypt.genSalt(10);
      const hashPassword = await bcrypt.hash(newPassword, salt);

      // Update password
      existUser.password = hashPassword;

      const result = await existUser.save();

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Password reset successfully",
        data: result,
      });
    } catch (error) {
      console.error("Reset password error:", error);

      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Unable to reset password. Please try again later",
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      const existingUser = await User.findOne({ email });

      if (!existingUser) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }

      // Check whether the account is verified
      if (!existingUser.isVerified) {
        return res.status(httpStatusCode.FORBIDDEN).json({
          success: false,
          message: "Please verify your email before logging in.",
        });
      }

      // Check whether the account is active
      if (!existingUser.isActive) {
        return res.status(httpStatusCode.FORBIDDEN).json({
          success: false,
          message: "Your account is inactive. Please contact support.",
        });
      }

      let isCheck = await bcrypt.compare(password, existingUser.password);

      if (!isCheck) {
        return res.status(httpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "Invalid Credentials",
        });
      }

      if (!existingUser.isVerified) {
        return res.status(404).json({
          success: false,
          message: "User not varified",
        });
      }

      // ACCESS TOKEN
      const accessToken = createAccessToken({
        id: existingUser._id,
        name: existingUser.fullName,
        email: existingUser.email,
        role: existingUser.role,
      });

      // REFRESH TOKEN
      const refreshToken = createRefreshToken({
        id: existingUser._id,
        name: existingUser.fullName,
        email: existingUser.email,
        role: existingUser.role,
      });

      existingUser.refreshToken = refreshToken;

      await existingUser.save();

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User logged in successfully",
        user: {
          id: existingUser._id,
          name: existingUser.name,
          email: existingUser.email,
          phone: existingUser.phone,
          role: existingUser.role,
        },
        accessToken,
        refreshToken,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async refreshToken(req, res) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(httpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "Refresh token is required",
        });
      }

      const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN);

      let account;
      let accessToken;

      account = await User.findOne({
        _id: decoded.id,
        refreshToken: refreshToken,
      });

      if (!account) {
        return res.status(httpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "Invalid refresh token",
        });
      }

      accessToken = createAccessToken({
        id: account._id,
        name: account.name,
        email: account.email,
        role: account.role,
      });

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Access token refreshed successfully",
        accessToken,
        refreshToken,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Invalid or expired refresh token",
      });
    }
  }

  async logout(req, res) {
    try {
      const existingUser = await User.findById(req.user.id);

      if (!existingUser) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }

      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Refresh token is required",
        });
      }

      if (existingUser.refreshToken !== refreshToken) {
        return res.status(httpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "Invalid refresh token",
        });
      }

      existingUser.refreshToken = null;

      await existingUser.save();

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Logged out successfully",
      });
    } catch (error) {
      console.error("Logout error:", error);

      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Unable to logout",
      });
    }
  }
}

module.exports = new UserController();
