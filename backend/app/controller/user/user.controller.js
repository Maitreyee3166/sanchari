const DriverApplication = require("../../models/DriverApplication");
const User = require("../../models/User");
const httpStatusCode = require("../../utils/httpStatusCode");

class UserController {
  async becomeDriver(req, res) {
    try {

      if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Please login before applying as a driver.",
      });
    }

      const userId = req.user.id;

      const { licenseNumber, vehicleType, vehicleNumber, vehicleModel } =
        req.body;

      // Validate required fields
      if (!licenseNumber || !vehicleType || !vehicleNumber || !vehicleModel) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }

      // Check user
      const existingUser = await User.findById(userId);

      if (!existingUser) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      if (existingUser.role === "driver") {
        return res.status(400).json({
          success: false,
          message: "You are already a driver",
        });
      }

      // Check existing application
      const existingApplication = await DriverApplication.findOne({
        userId,
      });

      if (existingApplication) {
        return res.status(400).json({
          success: false,
          message: "Driver application already submitted",
        });
      }

      // Check uploaded files
      if (!req.files?.licenseImage || !req.files?.vehicleImage) {
        return res.status(400).json({
          success: false,
          message: "License and vehicle images are required",
        });
      }

      const licenseFile = req.files.licenseImage[0];
      const vehicleFile = req.files.vehicleImage[0];

      // Create driver application
      const application = new DriverApplication({
        userId,
        licenseNumber,

        licenseImage: licenseFile.path,
        licenseImageCloudinaryId: licenseFile.filename,

        vehicleType,
        vehicleNumber,
        vehicleModel,

        vehicleImage: vehicleFile.path,
        vehicleImageCloudinaryId: vehicleFile.filename,
      });

      await User.findByIdAndUpdate(
        userId,
        { isVerified: false, role: "driver" },
        { new: true },
      );

      const result = await application.save();

      return res.status(httpStatusCode.CREATED).json({
        success: true,
        message: "Driver application submitted successfully. Waiting for admin approval.",
        data: result,
      });
    } catch (error) {
      console.error("Become driver error:", error);

      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Unable to submit driver application",
      });
    }
  }
}

module.exports = new UserController();
