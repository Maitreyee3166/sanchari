const Ride = require("../../models/Ride");
const User = require("../../models/User");
const httpStatusCode = require("../../utils/httpStatusCode");

class UserController {
  async allUsers(req, res) {
    try {
      const page = Math.max(1, parseInt(req.query.page) || 1);
      const limit = Math.max(1, parseInt(req.query.limit) || 10);

      const skip = (page - 1) * limit;

      const totalUsers = await User.countDocuments({
        role: "user",
        isVerified: true,
      });

      const allUsers = await User.find({ role: "user", isVerified: true })
        .select("-password -refreshToken")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Users get successfully",
        pagination: {
          totalUsers,
          page,
          totalPages: Math.ceil(totalUsers / limit),
          limit,
          hasNextPage: page < Math.ceil(totalUsers / limit),
          hasPrevPage: page > 1,
        },
        data: allUsers,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async statusUpdate(req, res) {
    try {
      const { id } = req.params;

      const user = await User.findById(id);

      if (!user) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }

      const updateStatusUser = await User.findByIdAndUpdate(
        id,
        { $set: { isActive: !user.isActive } },
        { new: true, runValidators: true }
      ).select("-password -refreshToken");

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User status updated successfully",
        data: updateStatusUser,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  // async softDeleteUser(req, res) {
  //   try {
  //     const { id } = req.params;

  //     if (!mongoose.Types.ObjectId.isValid(id)) {
  //       return res.status(httpStatusCode.BAD_REQUEST).json({
  //         success: false,
  //         message: "Invalid user ID",
  //       });
  //     }

  //     const user = await User.findById(id);

  //     if (!user) {
  //       return res.status(httpStatusCode.NOT_FOUND).json({
  //         success: false,
  //         message: "User not found",
  //       });
  //     }

  //     if (user.isDelete) {
  //       return res.status(httpStatusCode.BAD_REQUEST).json({
  //         success: false,
  //         message: "User is already deleted",
  //       });
  //     }

  //     const deletedUser = await User.findByIdAndUpdate(
  //       id,
  //       { $set: { isDelete: true } },
  //       { new: true, runValidators: true }
  //     );

  //     return res.status(httpStatusCode.OK).json({
  //       success: true,
  //       message: "User deleted successfully",
  //       data: deletedUser,
  //     });
  //   } catch (error) {
  //     return res.status(httpStatusCode.SERVER_ERROR).json({
  //       success: false,
  //       message: error.message,
  //     });
  //   }
  // } 
  
  async deleteUser(req, res) {
    try {
      const { id } = req.params;

      const user = await User.findById(id);

      if (!user) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "User not found",
        });
      }

      const deleteUser = await User.findByIdAndDelete(id);

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "User delete successfully",
        data: deleteUser
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new UserController();
