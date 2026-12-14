const Payment = require("../../models/Payment");
const httpStatusCode = require("../../utils/httpStatusCode");

// Escape regular expression input
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");


class PaymentController {

  async getAllAdminPayments(req, res) {
    try {
      // 1. Query parameters
      const page = Math.max(Number(req.query.page) || 1, 1);

      const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);

      const search = String(req.query.search || "").trim();
      const status = String(req.query.status || "all").toLowerCase();
      const method = String(req.query.method || "all").toLowerCase();

      // 2. Validate filters
      const validStatuses = [
        "all",
        "pending",
        "processing",
        "paid",
        "failed",
        "refunded",
      ];

      const validMethods = ["all", "online", "cash"];

      if (!validStatuses.includes(status)) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Invalid payment status",
        });
      }

      if (!validMethods.includes(method)) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Invalid payment method",
        });
      }

      const skip = (page - 1) * limit;

      // 3. Filter conditions
      const filterMatch = {};

      if (status !== "all") {
        filterMatch.paymentStatus = status;
      }

      if (method !== "all") {
        filterMatch.paymentMethod = method;
      }

      const searchRegex = search ? new RegExp(escapeRegex(search), "i") : null;

      const searchMatch = searchRegex
        ? {
            $or: [
              { transactionId: searchRegex },
              { razorpayOrderId: searchRegex },
              { razorpayPaymentId: searchRegex },
              { bookingIdText: searchRegex },
              { passengerName: searchRegex },
              { passengerEmail: searchRegex },
              { driverName: searchRegex },
            ],
          }
        : {};

      // 4. Aggregation pipeline
      const pipeline = [
        // Passenger details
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

        // Driver details
        {
          $lookup: {
            from: "users",
            localField: "driverId",
            foreignField: "_id",
            as: "driver",
          },
        },
        {
          $unwind: {
            path: "$driver",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Booking details
        {
          $lookup: {
            from: "bookings",
            localField: "bookingId",
            foreignField: "_id",
            as: "booking",
          },
        },
        {
          $unwind: {
            path: "$booking",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Ride details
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

        // Prepare searchable fields
        {
          $addFields: {
            transactionId: {
              $ifNull: [
                "$razorpayPaymentId",
                {
                  $ifNull: ["$razorpayOrderId", { $toString: "$_id" }],
                },
              ],
            },

            bookingIdText: {
              $toString: "$bookingId",
            },

            passengerName: {
              $ifNull: ["$passenger.name", "Unknown"],
            },

            passengerEmail: {
              $ifNull: ["$passenger.email", ""],
            },

            driverName: {
              $ifNull: ["$driver.name", "Unknown"],
            },
          },
        },

        // 5. Single top-level facet
        {
          $facet: {
            // Global dashboard statistics
            stats: [
              {
                $group: {
                  _id: null,

                  totalRevenue: {
                    $sum: {
                      $cond: [
                        { $eq: ["$paymentStatus", "paid"] },
                        "$amount",
                        0,
                      ],
                    },
                  },

                  successfulPayments: {
                    $sum: {
                      $cond: [{ $eq: ["$paymentStatus", "paid"] }, 1, 0],
                    },
                  },

                  pendingPayments: {
                    $sum: {
                      $cond: [
                        {
                          $in: ["$paymentStatus", ["pending", "processing"]],
                        },
                        1,
                        0,
                      ],
                    },
                  },

                  totalRefunds: {
                    $sum: {
                      $cond: [
                        { $eq: ["$paymentStatus", "refunded"] },
                        "$amount",
                        0,
                      ],
                    },
                  },

                  totalTransactions: {
                    $sum: 1,
                  },
                },
              },
              {
                $project: {
                  _id: 0,
                  totalRevenue: 1,
                  successfulPayments: 1,
                  pendingPayments: 1,
                  totalRefunds: 1,
                  totalTransactions: 1,
                },
              },
            ],

            // Global payment method summary
            paymentMethods: [
              {
                $group: {
                  _id: "$paymentMethod",
                  count: { $sum: 1 },
                },
              },
              {
                $project: {
                  _id: 0,
                  method: "$_id",
                  count: 1,
                },
              },
            ],

            // Filtered transaction count
            totalCount: [
              { $match: filterMatch },
              { $match: searchMatch },
              { $count: "total" },
            ],

            // Filtered and paginated transactions
            payments: [
              { $match: filterMatch },
              { $match: searchMatch },
              { $sort: { createdAt: -1 } },
              { $skip: skip },
              { $limit: limit },

              {
                $project: {
                  _id: 1,
                  transactionId: 1,

                  bookingId: 1,
                  bookingIdText: 1,

                  passenger: {
                    _id: "$passenger._id",
                    name: "$passengerName",
                    email: "$passengerEmail",
                    image: "$passenger.image",
                  },

                  driver: {
                    _id: "$driver._id",
                    name: "$driverName",
                    image: "$driver.image",
                  },

                  ride: {
                    _id: "$ride._id",
                    pickupLocation: "$ride.pickupLocation",
                    dropLocation: "$ride.dropLocation",
                    departureTime: "$ride.departureTime",
                  },

                  amount: 1,
                  currency: 1,
                  paymentMethod: 1,
                  paymentStatus: 1,

                  razorpayOrderId: 1,
                  razorpayPaymentId: 1,

                  couponId: 1,
                  paidAt: 1,
                  createdAt: 1,
                },
              },
            ],
          },
        },
      ];

      // 6. Execute aggregation
      const [result] = await Payment.aggregate(pipeline);

      // 7. Prepare response
      const stats = result?.stats?.[0] || {
        totalRevenue: 0,
        successfulPayments: 0,
        pendingPayments: 0,
        totalRefunds: 0,
        totalTransactions: 0,
      };

      const totalTransactions = result?.totalCount?.[0]?.total || 0;

      const payments = result?.payments || [];

      const totalPages = Math.ceil(totalTransactions / limit);

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Admin payments fetched successfully",
        stats,
        paymentMethods: result?.paymentMethods || [],
        pagination: {
          currentPage: page,
          totalPages,
          totalTransactions,
          limit,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },

        payments,
      });
    } catch (error) {
      console.error("Get admin payments error:", error);

      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Unable to fetch admin payments",
        error: error.message,
      });
    }
  }
}

module.exports = new PaymentController();
