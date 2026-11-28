const User = require("../models/user");
const httpStatusCode = require("../utils/httpStatusCode");

const cloudinary = require("../config/cloudinary");

class AdminController {
  async getUsers(req, res) {
    try {
      const allExistingUsers = await User.find({
        role: { $ne: "admin" },
      });

      if (allExistingUsers.length === 0) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Users doesn't exist",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "All users get successfully",
        allExistingUsers,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getUserById(req, res) {
    try {
      const id = req.params.id;

      const existingUser = await User.findById(id);

      if (!existingUser) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User doesn't found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User gets successfully",
        data: existingUser,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async toggleIsactivUser(req, res) {
    try {
      const id = req.params.id;

      const existingUser = await User.findById(id);

      if (!existingUser) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User doesn't found",
        });
      }

      if (existingUser.isActive === false) {
        const updateUser = await User.findByIdAndUpdate(id, { isActive: true }, { new: true });

        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "User activated successfully",
          data: updateUser
        });
      }

      const updateUser = await User.findByIdAndUpdate(id, { isActive: false }, { new: true });

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User deactivated successfully",
        data: updateUser
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async softDeleteUser(req, res) {
    try {
      const id = req.params.id;

      const existingUser = await User.findById(id);

      if (!existingUser) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User doesn't found",
        });
      }

      await User.findByIdAndUpdate(id, { isDelete: true }, { new: true });

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User soft deleted successfully",
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteUser(req, res) {
    try {
      const id = req.params.id;

      const existingUser = await User.findById(id);

      if (!existingUser) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User doesn't found",
        });
      }

      if (existingUser.cloudinaryId) {
        await cloudinary.uploader.destroy(existingUser.cloudinaryId);
      }

      await User.findByIdAndDelete(id);

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User deleted successfully",
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new AdminController();
