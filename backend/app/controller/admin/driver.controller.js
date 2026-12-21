const User = require("../../models/User");
const DriverApplication = require("../../models/DriverApplication");
const httpStatusCode = require("../../utils/httpStatusCode");
const mongoose = require("mongoose");
const sendEmail = require("../../utils/sendEmail");


class AdminDriverController {
  async allDrivers(req, res) {
    try {
      const page = Math.max(1, parseInt(req.query.page) || 1);
      const limit = Math.max(1, parseInt(req.query.limit) || 10);
      const skip = (page - 1) * limit;

      const allDrivers = await User.aggregate([
        {
          $lookup: {
            from: DriverApplication.collection.name,
            localField: "_id",
            foreignField: "userId",
            as: "application",
          },
        },
        {
          $unwind: {
            path: "$application",
            preserveNullAndEmptyArrays: false,
          },
        },
        {
          $project: {
            password: 0,
            refreshToken: 0,
          },
        },
        {
          $sort: {
            createdAt: -1,
          },
        },
        {
          $facet: {
            metadata: [{ $count: "totalDrivers" }],
            data: [{ $skip: skip }, { $limit: limit }],
          },
        },
      ]);

      const totalUsers = allDrivers[0]?.metadata[0]?.totalDrivers || 0;

      const totalPages = Math.ceil(totalUsers / limit);
      
      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Drivers fetched successfully",
        pagination: {
          totalUsers,
          page,
          limit,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },
        data: allDrivers[0]?.data || [],
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getDriverApplicationById(req, res) {
    try {
      const { userId } = req.params;

      if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
      }

      const driver = await User.aggregate([
        {
          $match: {
            _id: new mongoose.Types.ObjectId(userId),
          },
        },
        {
          $lookup: {
            from: DriverApplication.collection.name,
            localField: "_id",
            foreignField: "userId",
            as: "application",
          },
        },
        {
          $unwind: {
            path: "$application",
            preserveNullAndEmptyArrays: false,
          },
        },
        {
          $project: {
            password: 0,
            refreshToken: 0,
          },
        },
      ]);

      if (!driver.length) {
        return res.status(404).json({
          success: false,
          message: "Driver application not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Driver application fetched successfully",
        data: driver[0],
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async verifyDriverApplication(req, res) {
    try {
      const { userId } = req.params;

      const { status, rejectionReason } = req.body;

      // Validate userId
      if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
      }

      // Validate status
      if (!["approved", "rejected"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Status must be approved or rejected",
        });
      }

      if (status === "rejected" && !rejectionReason?.trim()) {
        return res.status(400).json({
          success: false,
          message: "Rejection reason is required",
        });
      }

      // Find application using userId
      const application = await DriverApplication.findOne({ userId });

      if (!application) {
        return res.status(404).json({
          success: false,
          message: "Driver application not found",
        });
      }

      // Find associated user
      const user = await User.findById(userId);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "Associated user not found",
        });
      }

      if (application.status === "approved" || user.isVerified) {
        return res.status(400).json({
          success: false,
          message: "This driver application has already been approved",
        });
      }

      if (application.status === "rejected") {
        return res.status(400).json({
          success: false,
          message: "This driver application has already been rejected",
        });
      }

      // Update application
      application.status = status;
      application.rejectionReason =
        status === "rejected" ? rejectionReason.trim() : null;

      await application.save();

      // Update user role & status
      user.role = status === "approved" ? "driver" : "user";
       user.isVerified = true;
      await user.save();

      await sendEmail(req, user, "driverApproved");

      // Fetch complete updated details
      const updatedApplication = await DriverApplication.aggregate([
        {
          $match: {
            userId: new mongoose.Types.ObjectId(userId),
          },
        },
        {
          $lookup: {
            from: User.collection.name,
            localField: "userId",
            foreignField: "_id",
            as: "user",
          },
        },
        {
          $unwind: "$user",
        },
        {
          $project: {
            "user.password": 0,
            "user.refreshToken": 0,
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message:
          status === "approved"
            ? "Driver application approved successfully"
            : "Driver application rejected successfully",
        data: updatedApplication[0],
      });
    } catch (error) {
      console.error("Driver verification error:", error);

      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Failed to verify driver application",
        error: error.message,
      });
    }
  }
}

module.exports = new AdminDriverController();
