const Booking = require("../../models/Booking");

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

class AdminRideController {
  async getAllRides(req, res) {
    try {
      // 1. Pagination and filters
      const page = Math.max(Number(req.query.page) || 1, 1);

      const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);

      const search = String(req.query.search || "").trim();
      const status = String(req.query.status || "all").toLowerCase();

      const validStatuses = [
        "all",
        "completed",
        "ongoing",
        "pending",
        "cancelled",
      ];

      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid ride status",
        });
      }

      const skip = (page - 1) * limit;

      // 2. Build status filter
      const statusMatch = {};

      if (status !== "all") {
        statusMatch.displayStatus = status;
      }

      // 3. Build search filter
      const searchRegex = search ? new RegExp(escapeRegex(search), "i") : null;

      const searchMatch = searchRegex
        ? {
            $or: [
              { bookingIdText: searchRegex },
              { passengerName: searchRegex },
              { driverName: searchRegex },
              { pickupAddress: searchRegex },
              { dropAddress: searchRegex },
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

        // Driver details from Ride.driverId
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

        // Prepare display and search fields
        {
          $addFields: {
            bookingIdText: {
              $toString: "$_id",
            },

            passengerName: {
              $ifNull: ["$passenger.name", "Unknown"],
            },

            driverName: {
              $ifNull: ["$driver.name", "Unknown"],
            },

            pickupAddress: {
              $ifNull: ["$ride.pickupLocation.address", "Not available"],
            },

            dropAddress: {
              $ifNull: ["$ride.dropLocation.address", "Not available"],
            },

            // Convert Booking status into UI status
            displayStatus: {
              $switch: {
                branches: [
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
                  {
                    case: {
                      $eq: [{ $toLower: "$bookingStatus" }, "pending"],
                    },
                    then: "pending",
                  },
                  {
                    case: {
                      $eq: [{ $toLower: "$bookingStatus" }, "confirmed"],
                    },
                    then: "ongoing",
                  },
                ],
                default: "pending",
              },
            },
          },
        },

        // 5. Single top-level facet
        {
          $facet: {
            // Global statistics
            stats: [
              {
                $group: {
                  _id: null,

                  totalRides: {
                    $sum: 1,
                  },

                  completedRides: {
                    $sum: {
                      $cond: [{ $eq: ["$displayStatus", "completed"] }, 1, 0],
                    },
                  },

                  ongoingRides: {
                    $sum: {
                      $cond: [{ $eq: ["$displayStatus", "ongoing"] }, 1, 0],
                    },
                  },

                  pendingRides: {
                    $sum: {
                      $cond: [{ $eq: ["$displayStatus", "pending"] }, 1, 0],
                    },
                  },

                  cancelledRides: {
                    $sum: {
                      $cond: [{ $eq: ["$displayStatus", "cancelled"] }, 1, 0],
                    },
                  },

                  totalRevenue: {
                    $sum: {
                      $cond: [
                        { $eq: ["$displayStatus", "completed"] },
                        { $ifNull: ["$fare", 0] },
                        0,
                      ],
                    },
                  },
                },
              },
              {
                $project: {
                  _id: 0,
                  totalRides: 1,
                  completedRides: 1,
                  ongoingRides: 1,
                  pendingRides: 1,
                  cancelledRides: 1,
                  totalRevenue: 1,
                },
              },
            ],

            // Filtered record count
            totalCount: [
              { $match: statusMatch },
              { $match: searchMatch },
              { $count: "total" },
            ],

            // Filtered and paginated booking rows
            rides: [
              { $match: statusMatch },
              { $match: searchMatch },
              { $sort: { createdAt: -1 } },
              { $skip: skip },
              { $limit: limit },

              {
                $project: {
                  _id: 1,
                  bookingId: "$_id",
                  rideId: "$ride._id",

                  passenger: {
                    _id: "$passenger._id",
                    name: "$passengerName",
                    email: "$passenger.email",
                    image: "$passenger.image",
                  },

                  driver: {
                    _id: "$driver._id",
                    name: "$driverName",
                    email: "$driver.email",
                    image: "$driver.image",
                  },

                  pickup: "$pickupAddress",
                  destination: "$dropAddress",

                  departureTime: "$ride.departureTime",
                  fare: { $ifNull: ["$fare", 0] },

                  bookingStatus: 1,
                  status: "$displayStatus",

                  seatsBooked: 1,
                  createdAt: 1,
                  confirmedAt: 1,
                  cancelledAt: 1,
                },
              },
            ],
          },
        },
      ];

      // 6. Execute aggregation
      const [result] = await Booking.aggregate(pipeline);

      const stats = result?.stats?.[0] || {
        totalRides: 0,
        completedRides: 0,
        ongoingRides: 0,
        pendingRides: 0,
        cancelledRides: 0,
        totalRevenue: 0,
      };

      const totalRides = result?.totalCount?.[0]?.total || 0;

      const rides = result?.rides || [];

      const totalPages = Math.ceil(totalRides / limit);

      // 7. Response
      return res.status(200).json({
        success: true,
        message: "Admin rides fetched successfully",

        stats,

        pagination: {
          currentPage: page,
          totalPages,
          totalRides,
          limit,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },

        rides,
      });
    } catch (error) {
      console.error("Get admin rides error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to fetch admin rides",
        error: error.message,
      });
    }
  }
}

module.exports = new AdminRideController();
