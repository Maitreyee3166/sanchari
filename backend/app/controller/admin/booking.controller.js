const Booking = require("../../models/Booking");

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

class BookingController {
  async getAllBookings(req, res) {
    try {
      // 1. Query parameters
      const page = Math.max(Number(req.query.page) || 1, 1);

      const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);

      const search = String(req.query.search || "").trim();

      const status = String(req.query.status || "all").toLowerCase();

      const paymentStatus = String(
        req.query.paymentStatus || "all",
      ).toLowerCase();

      // 2. Validation
      const validStatuses = [
        "all",
        "confirmed",
        "pending",
        "completed",
        "cancelled",
      ];

      const validPaymentStatuses = ["all", "paid", "pending", "refunded"];

      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking status",
        });
      }

      if (!validPaymentStatuses.includes(paymentStatus)) {
        return res.status(400).json({
          success: false,
          message: "Invalid payment status",
        });
      }

      const skip = (page - 1) * limit;

      // 3. Booking status filter
      const statusMatch = {};

      if (status !== "all") {
        statusMatch.displayBookingStatus = status;
      }

      // 4. Payment status filter
      const paymentMatch = {};

      if (paymentStatus !== "all") {
        paymentMatch.displayPaymentStatus = paymentStatus;
      }

      // 5. Search filter
      const searchRegex = search ? new RegExp(escapeRegex(search), "i") : null;

      const searchMatch = searchRegex
        ? {
            $or: [
              { bookingIdText: searchRegex },
              { passengerName: searchRegex },
              { passengerEmail: searchRegex },
              { driverName: searchRegex },
              { driverPhone: searchRegex },
              { pickupAddress: searchRegex },
              { dropAddress: searchRegex },
            ],
          }
        : {};

      // 6. Aggregation pipeline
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

        // Driver details
        {
          $lookup: {
            from: "users",
            localField: "ride.driverId",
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

        // Payment details
        {
          $lookup: {
            from: "payments",
            localField: "_id",
            foreignField: "bookingId",
            as: "payment",
          },
        },
        {
          $unwind: {
            path: "$payment",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Prepare display fields
        {
          $addFields: {
            bookingIdText: {
              $concat: [
                "BK-",
                { $toUpper: { $substrCP: [{ $toString: "$_id" }, 0, 8] } },
              ],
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

            driverPhone: {
              $ifNull: ["$driver.phone", ""],
            },

            pickupAddress: {
              $ifNull: ["$ride.pickupLocation.address", "Not available"],
            },

            dropAddress: {
              $ifNull: ["$ride.dropLocation.address", "Not available"],
            },

            // Normalize booking status
            displayBookingStatus: {
              $switch: {
                branches: [
                  {
                    case: {
                      $eq: [{ $toLower: "$bookingStatus" }, "confirmed"],
                    },
                    then: "confirmed",
                  },
                  {
                    case: {
                      $eq: [{ $toLower: "$bookingStatus" }, "pending"],
                    },
                    then: "pending",
                  },
                  {
                    case: {
                      $eq: [{ $toLower: "$bookingStatus" }, "completed"],
                    },
                    then: "completed",
                  },
                  {
                    case: {
                      $eq: [{ $toLower: "$bookingStatus" }, "cancelled"],
                    },
                    then: "cancelled",
                  },
                ],
                default: "pending",
              },
            },

            // Normalize payment status for UI
            displayPaymentStatus: {
              $switch: {
                branches: [
                  {
                    case: {
                      $eq: [
                        {
                          $toLower: {
                            $ifNull: ["$payment.paymentStatus", "pending"],
                          },
                        },
                        "paid",
                      ],
                    },
                    then: "paid",
                  },
                  {
                    case: {
                      $eq: [
                        {
                          $toLower: {
                            $ifNull: ["$payment.paymentStatus", "pending"],
                          },
                        },
                        "refunded",
                      ],
                    },
                    then: "refunded",
                  },
                ],
                default: "pending",
              },
            },

            // Keep the real payment method.
            // "online" is not necessarily UPI or Card.
            displayPaymentMethod: {
              $ifNull: ["$payment.paymentMethod", "N/A"],
            },
          },
        },

        // 7. Single top-level facet
        {
          $facet: {
            // Global statistics
            stats: [
              {
                $group: {
                  _id: null,

                  totalBookings: {
                    $sum: 1,
                  },

                  confirmedBookings: {
                    $sum: {
                      $cond: [
                        { $eq: ["$displayBookingStatus", "confirmed"] },
                        1,
                        0,
                      ],
                    },
                  },

                  pendingBookings: {
                    $sum: {
                      $cond: [
                        { $eq: ["$displayBookingStatus", "pending"] },
                        1,
                        0,
                      ],
                    },
                  },

                  completedBookings: {
                    $sum: {
                      $cond: [
                        { $eq: ["$displayBookingStatus", "completed"] },
                        1,
                        0,
                      ],
                    },
                  },

                  cancelledBookings: {
                    $sum: {
                      $cond: [
                        { $eq: ["$displayBookingStatus", "cancelled"] },
                        1,
                        0,
                      ],
                    },
                  },
                },
              },
              {
                $project: {
                  _id: 0,
                  totalBookings: 1,
                  confirmedBookings: 1,
                  pendingBookings: 1,
                  completedBookings: 1,
                  cancelledBookings: 1,
                },
              },
            ],

            // Filtered count
            totalCount: [
              { $match: statusMatch },
              { $match: paymentMatch },
              { $match: searchMatch },
              { $count: "total" },
            ],

            // Filtered booking list
            bookings: [
              { $match: statusMatch },
              { $match: paymentMatch },
              { $match: searchMatch },
              { $sort: { createdAt: -1 } },
              { $skip: skip },
              { $limit: limit },

              {
                $project: {
                  _id: 1,
                  bookingId: "$_id",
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
                    phone: "$driverPhone",
                    image: "$driver.image",
                  },

                  rideId: "$ride._id",

                  pickup: "$pickupAddress",
                  destination: "$dropAddress",

                  departureTime: "$ride.departureTime",

                  fare: { $ifNull: ["$fare", 0] },
                  passengers: { $ifNull: ["$seatsBooked", 1] },

                  paymentMethod: "$displayPaymentMethod",
                  paymentStatus: "$displayPaymentStatus",

                  bookingStatus: "$displayBookingStatus",
                  originalBookingStatus: "$bookingStatus",

                  paidAt: "$payment.paidAt",
                  paymentId: "$payment._id",

                  createdAt: 1,
                  confirmedAt: 1,
                  cancelledAt: 1,
                },
              },
            ],
          },
        },
      ];

      // 8. Execute aggregation
      const [result] = await Booking.aggregate(pipeline);

      const stats = result?.stats?.[0] || {
        totalBookings: 0,
        confirmedBookings: 0,
        pendingBookings: 0,
        completedBookings: 0,
        cancelledBookings: 0,
      };

      const totalBookings = result?.totalCount?.[0]?.total || 0;

      const bookings = result?.bookings || [];

      const totalPages = Math.ceil(totalBookings / limit);

      // 9. Response
      return res.status(200).json({
        success: true,
        message: "Admin bookings fetched successfully",

        stats,

        pagination: {
          currentPage: page,
          totalPages,
          totalBookings,
          limit,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },

        bookings,
      });
    } catch (error) {
      console.error("Get admin bookings error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to fetch admin bookings",
        error: error.message,
      });
    }
  }
}

module.exports = new BookingController();
