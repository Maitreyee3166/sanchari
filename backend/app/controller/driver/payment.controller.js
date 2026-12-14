const mongoose = require("mongoose");
const Payment = require("../../models/Payment");

class DriverPaymentController {
  async getDriverEarnings(req, res) {
    try {
      const driverId = req.user.id;

      if (!mongoose.Types.ObjectId.isValid(driverId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid driver ID",
        });
      }

      const page = Math.max(Number(req.query.page) || 1, 1);
      const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);

      const skip = (page - 1) * limit;

      const transactions = await Payment.aggregate([
        // Find booking
        {
          $lookup: {
            from: "bookings",
            localField: "bookingId",
            foreignField: "_id",
            as: "booking",
          },
        },
        {
          $unwind: "$booking",
        },

        // Find ride
        {
          $lookup: {
            from: "rides",
            localField: "booking.rideId",
            foreignField: "_id",
            as: "ride",
          },
        },
        {
          $unwind: "$ride",
        },

        // Only this driver's transactions
        {
          $match: {
            "ride.driverId": new mongoose.Types.ObjectId(driverId),
          },
        },

        // Find passenger
        {
          $lookup: {
            from: "users",
            localField: "booking.passengerId",
            foreignField: "_id",
            as: "passenger",
          },
        },
        {
          $unwind: {
            path: "$passenger",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Format transaction
        {
          $project: {
            _id: 1,
            bookingId: "$booking._id",
            rideId: "$ride._id",

            passenger: {
              _id: "$passenger._id",
              name: "$passenger.name",
              profileImage: "$passenger.profileImage",
            },

            amount: 1,
            paymentMethod: 1,
            paymentStatus: 1,

            date: {
              $ifNull: ["$paidAt", "$createdAt"],
            },

            createdAt: 1,
            paidAt: 1,
          },
        },

        {
          $sort: {
            date: -1,
          },
        },
      ]);

      // Earnings summary
      const totalTransactions = transactions.length;

      const completedTransactions = transactions.filter(
        (item) => item.paymentStatus === "paid",
      );

      const pendingTransactions = transactions.filter(
        (item) => item.paymentStatus === "pending",
      );

      const totalEarnings = completedTransactions.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0,
      );

      const pendingEarnings = pendingTransactions.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0,
      );

      // Paginate transactions
      const paginatedTransactions = transactions.slice(skip, skip + limit);

      return res.status(200).json({
        success: true,
        message: "Driver earnings fetched successfully",

        summary: {
          totalEarnings,
          pendingEarnings,
          totalTransactions,
          completedTransactions: completedTransactions.length,
          pendingTransactions: pendingTransactions.length,
        },

        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalTransactions / limit),
          totalRecords: totalTransactions,
          limit,
        },

        data: paginatedTransactions,
      });
    } catch (error) {
      console.error("Get Driver Earnings Error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to fetch driver earnings",
      });
    }
  }

    async getDriverPaymentHistory(req, res) {
    try {
      const driverId = req.user.id;

      const page = Math.max(1, Number(req.query.page) || 1);
      const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
      const skip = (page - 1) * limit;

      const driverObjectId = new mongoose.Types.ObjectId(driverId);

      const matchStage = {
        driverId: driverObjectId,
      };

      const [result] = await Payment.aggregate([
        {
          $match: matchStage,
        },
        {
          $sort: {
            createdAt: -1,
          },
        },
        {
          $facet: {
            payments: [
              { $skip: skip },
              { $limit: limit },

              {
                $lookup: {
                  from: "rides",
                  localField: "rideId",
                  foreignField: "_id",
                  as: "ride",
                },
              },
              {
                $unwind: {
                  path: "$ride",
                  preserveNullAndEmptyArrays: true,
                },
              },
              {
                $lookup: {
                  from: "users",
                  localField: "passengerId",
                  foreignField: "_id",
                  as: "passenger",
                },
              },
              {
                $unwind: {
                  path: "$passenger",
                  preserveNullAndEmptyArrays: true,
                },
              },
              {
                $project: {
                  bookingId: 1,
                  rideId: 1,
                  amount: 1,
                  currency: 1,
                  paymentMethod: 1,
                  paymentStatus: 1,
                  razorpayOrderId: 1,
                  razorpayPaymentId: 1,
                  paidAt: 1,
                  createdAt: 1,

                  rideStatus: "$ride.status",

                  passenger: {
                    _id: "$passenger._id",
                    name: "$passenger.name",
                    email: "$passenger.email",
                    phone: "$passenger.phone",
                  },
                },
              },
            ],

            totalCount: [{ $count: "count" }],
          },
        },
      ]);

      const totalPayments = result.totalCount[0]?.count || 0;

      return res.status(200).json({
        success: true,
        message: "Driver payment history fetched successfully.",
        data: result.payments,
        pagination: {
          currentPage: page,
          limit,
          totalPayments,
          totalPages: Math.ceil(totalPayments / limit),
          hasNextPage: page * limit < totalPayments,
          hasPrevPage: page > 1,
        },
      });
    } catch (error) {
      console.error("Driver Payment History Error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to fetch driver payment history.",
      });
    }
  }
}

module.exports = new DriverPaymentController();
