const Ride = require("../../models/Ride");
const User = require("../../models/User");
const { getLastSevenDaysRideActivity } = require("../../utils/adminDashboard.helper");
const httpStatusCode = require("../../utils/httpStatusCode");

class DashboardController {
  
 async getAdminDashboardStats(req, res) {
  try {
    const [
      totalUsers,
      verifiedDrivers,
      totalRides,
      rideActivity,
    ] = await Promise.all([
      User.countDocuments({ role: "user" }),

      User.countDocuments({
        role: "driver",
        isVerified: true,
      }),

      Ride.countDocuments(),

      getLastSevenDaysRideActivity(),
    ]);

    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Dashboard statistics fetched successfully",

      stats: {
        totalUsers,
        verifiedDrivers,
        totalRides,
      },

      rideActivity,
    });
  } catch (error) {
    console.error("Admin dashboard stats error:", error);

    return res.status(httpStatusCode.SERVER_ERROR).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
      error: error.message,
    });
  }
}

}

module.exports = new DashboardController();