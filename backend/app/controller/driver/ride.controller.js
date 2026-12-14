const Booking = require("../../models/Booking");
const DriverAvailability = require("../../models/DriverAvailability");
const mongoose = require("mongoose");
const httpStatusCode = require("../../utils/httpStatusCode");

const User = require("../../models/User");
const RideRequest = require("../../models/RideRequest");

const Ride = require("../../models/Ride");

const calculateDistance = (pickup, drop) => {
  const [lon1, lat1] = pickup;
  const [lon2, lat2] = drop;

  const toRad = (value) => (value * Math.PI) / 180;

  const R = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};


class DriverRidesController {
  async getDriverRideRequests(req, res) {
    try {
      const driverId = new mongoose.Types.ObjectId(req.user.id);

      const rideRequests = await RideRequest.aggregate([
        // 1. Get pending and accepted requests
        {
          $match: {
            driverId,
            status: { $in: ["pending", "accepted"] },
          },
        },

        // 2. Get passenger details
        {
          $lookup: {
            from: "users",
            localField: "passengerId",
            foreignField: "_id",
            as: "passenger",
          },
        },
        {
          $unwind: "$passenger",
        },

        // 3. Get associated booking
        {
          $lookup: {
            from: "bookings",
            let: {
              requestId: "$_id",
            },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $eq: ["$rideRequestId", "$$requestId"],
                  },
                  bookingStatus: {
                    $in: ["confirmed", "completed"],
                  },
                },
              },
              {
                $project: {
                  _id: 1,
                  rideId: 1,
                  rideRequestId: 1,
                  passengerId: 1,
                  seatsBooked: 1,
                  fare: 1,
                  bookingStatus: 1,
                  paymentStatus: 1,
                  confirmedAt: 1,
                },
              },
            ],
            as: "booking",
          },
        },

        // 4. Get payment for the booking
        {
          $lookup: {
            from: "payments",
            let: {
              bookingId: { $arrayElemAt: ["$booking._id", 0] },
            },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $eq: ["$bookingId", "$$bookingId"],
                  },
                  paymentStatus: "paid",
                },
              },
            ],
            as: "successfulPayment",
          },
        },

        // 5. Exclude requests with successful payment
        {
          $match: {
            "successfulPayment.0": { $exists: false },
          },
        },

        // 6. Convert booking array to object or null
        {
          $unwind: {
            path: "$booking",
            preserveNullAndEmptyArrays: true,
          },
        },

        // 7. Response fields
        {
          $project: {
            _id: 1,
            driverId: 1,
            rideId: 1,
            pickupLocation: 1,
            dropLocation: 1,
            seatsRequested: 1,
            fare: 1,
            status: 1,
            createdAt: 1,

            booking: {
              $ifNull: ["$booking", null],
            },

            passenger: {
              _id: "$passenger._id",
              name: "$passenger.name",
              email: "$passenger.email",
              phone: "$passenger.phone",
              image: "$passenger.image",
            },
          },
        },

        // 8. Latest requests first
        {
          $sort: {
            createdAt: -1,
          },
        },
      ]);

      const rideRequestsResponse = rideRequests.map((ride) => ({
        ...ride,
        distance: calculateDistance(
          ride.pickupLocation.coordinates,
          ride.dropLocation.coordinates,
        ),
      }));

      return res.status(200).json({
        success: true,
        message: "Driver ride requests fetched successfully.",
        count: rideRequestsResponse.length,
        data: rideRequestsResponse,
      });
    } catch (error) {
      console.error("Get Driver Ride Requests Error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch ride requests.",
      });
    }
  }

  async acceptRideRequest(req, res) {
    const session = await mongoose.startSession();

    try {
      const driverId = req.user.id;
      const { rideRequestId } = req.params;

      if (!rideRequestId) {
        return res.status(400).json({
          success: false,
          message: "Ride request ID is required.",
        });
      }

      let acceptedRequest;
      let acceptedRide;
      let booking;
      let existingPassengers = [];

      await session.withTransaction(async () => {
        // 1. Find pending request that has not expired
        const rideRequest = await RideRequest.findOne({
          _id: rideRequestId,
          driverId,
          status: "pending",
          expiresAt: { $gt: new Date() },
        }).session(session);

        if (!rideRequest) {
          const error = new Error(
            "Ride request has expired or is no longer available.",
          );
          error.status = 400;
          throw error;
        }

        // 2. Check driver availability
        const availability = await DriverAvailability.findOne({
          driverId,
          isAvailable: true,
        }).session(session);

        if (!availability) {
          const error = new Error("Driver is currently unavailable.");
          error.status = 400;
          throw error;
        }

        // 3. Check active ride
        const activeRide = await Ride.findOne({
          driverId,
          status: { $in: ["scheduled", "ongoing"] },
        }).session(session);

        if (
          activeRide &&
          (!rideRequest.rideId ||
            activeRide._id.toString() !== rideRequest.rideId.toString())
        ) {
          const error = new Error(
            "You already have an active ride. Complete it before accepting another ride.",
          );
          error.status = 409;
          throw error;
        }

        // 4. Existing ride or new ride
        if (rideRequest.rideId) {
          // EXISTING RIDE
          const ride = await Ride.findOne({
            _id: rideRequest.rideId,
            driverId,
            status: "scheduled",
          }).session(session);

          if (!ride) {
            const error = new Error("Existing ride not found.");
            error.status = 404;
            throw error;
          }

          // Prevent duplicate booking
          const alreadyBooked = await Booking.findOne({
            rideId: ride._id,
            passengerId: rideRequest.passengerId,
            bookingStatus: "confirmed",
          }).session(session);

          if (alreadyBooked) {
            const error = new Error(
              "Passenger is already booked on this ride.",
            );
            error.status = 409;
            throw error;
          }

          // Get existing passengers
          const oldBookings = await Booking.find({
            rideId: ride._id,
            bookingStatus: "confirmed",
          })
            .select("passengerId")
            .session(session);

          existingPassengers = [
            ...new Set(oldBookings.map((item) => item.passengerId.toString())),
          ];

          // Update available seats atomically
          const updatedRide = await Ride.findOneAndUpdate(
            {
              _id: ride._id,
              availableSeats: {
                $gte: rideRequest.seatsRequested,
              },
            },
            {
              $inc: {
                availableSeats: -rideRequest.seatsRequested,
              },
            },
            {
              new: true,
              session,
            },
          );

          if (!updatedRide) {
            const error = new Error("Not enough seats available.");
            error.status = 400;
            throw error;
          }

          acceptedRide = updatedRide;
        } else {
          // NEW RIDE

          if (availability.totalSeats < rideRequest.seatsRequested) {
            const error = new Error("Not enough seats available.");
            error.status = 400;
            throw error;
          }

          const [newRide] = await Ride.create(
            [
              {
                driverId,
                pickupLocation: rideRequest.pickupLocation,
                dropLocation: rideRequest.dropLocation,
                totalSeats: availability.totalSeats,
                availableSeats:
                  availability.totalSeats - rideRequest.seatsRequested,
                status: "scheduled",
                departureTime: rideRequest.departureTime,
              },
            ],
            { session },
          );

          acceptedRide = newRide;

          // Attach ride to request
          rideRequest.rideId = newRide._id;
        }

        // 5. Create booking
        const [newBooking] = await Booking.create(
          [
            {
              rideId: acceptedRide._id,
              rideRequestId: rideRequest._id,
              passengerId: rideRequest.passengerId,
              seatsBooked: rideRequest.seatsRequested,
              fare: rideRequest.fare,
              bookingStatus: "confirmed",
              confirmedAt: new Date(),
            },
          ],
          { session },
        );

        booking = newBooking;

        // 6. Update ride request status
        rideRequest.status = "accepted";

        await rideRequest.save({ session });

        acceptedRequest = rideRequest;
      });

      const io = req.app.get("io");

      if (io) {
        // Check passenger room
        const passengerRoom = `user:${acceptedRequest.passengerId.toString()}`;

        console.log("Expected passenger room:", passengerRoom);

        console.log(
          "Passenger room exists:",
          io.sockets.adapter.rooms.has(passengerRoom),
        );
        const passengerId = acceptedRequest.passengerId.toString();

        const notification = {
          id: acceptedRequest._id.toString(),
          title: "Ride Request Accepted",
          message: "The driver accepted your ride request.",
          type: "booking_accepted",
          rideRequestId: acceptedRequest._id,
          rideId: acceptedRide._id,
          bookingId: booking._id,
          driverId,
          passengerId,
          createdAt: new Date(),
        };

        // Your existing notification code
        io.to(passengerRoom).emit("rideRequestAccepted", notification);
      }

      // 8. Success response
      return res.status(200).json({
        success: true,
        message: "Ride request accepted successfully.",
        data: {
          ride: acceptedRide,
          booking,
          rideRequest: acceptedRequest,
        },
      });
    } catch (error) {
      console.error("Accept ride request error:", error);

      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to accept ride request.",
      });
    } finally {
      await session.endSession();
    }
  }

  async rejectRideRequest(req, res) {
    try {
      const driverId = req.user.id;
      const { rideRequestId } = req.params;

      // 1. Validate request ID
      if (!rideRequestId) {
        const error = new Error("Ride request ID is required.");
        error.status = 400;
        throw error;
      }

      // 2. Find pending request belonging to this driver
      const rideRequest = await RideRequest.findOne({
        _id: rideRequestId,
        driverId,
        status: "pending",
      });

      if (!rideRequest) {
        const error = new Error(
          "Pending ride request not found or already processed.",
        );
        error.status = 404;
        throw error;
      }

      // 3. Update request status
      rideRequest.status = "rejected";
      await rideRequest.save();

      // 4. Socket.IO notification
      const io = req.app.get("io");

      if (io) {
        const notification = {
          id: rideRequest._id.toString(),
          title: "Ride Request Rejected",
          message: "The driver has rejected your ride request.",
          rideRequestId: rideRequest._id,
          driverId,
          passengerId: rideRequest.passengerId,
          rideId: rideRequest.rideId || null,
          createdAt: new Date(),
        };

        // Notify requesting passenger
        io.to(`user:${rideRequest.passengerId.toString()}`).emit(
          "rideRequestRejected",
          notification,
        );
      }

      // 5. Success response
      return res.status(200).json({
        success: true,
        message: "Ride request rejected successfully.",
        data: {
          ride: rideRequest,
          rideRequest,
        },
      });
    } catch (error) {
      console.error("Reject ride request error:", error);

      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Failed to reject ride request.",
      });
    }
  }

  async getDriverActiveRide(req, res) {
    try {
      const driverId = req.user.id;
      const { bookingId } = req.params;

      if (!bookingId) {
        return res.status(400).json({
          success: false,
          message: "Booking ID is required.",
        });
      }

      // 1. Find booking
      const booking = await Booking.findOne({
        _id: bookingId,
        bookingStatus: {
          $in: ["confirmed", "ongoing"],
        },
      });

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found.",
        });
      }

      // 2. Find ride and verify driver ownership
      const ride = await Ride.findOne({
        _id: booking.rideId,
        driverId,
        status: {
          $in: ["scheduled", "ongoing"],
        },
      });

      if (!ride) {
        return res.status(404).json({
          success: false,
          message: "Active ride not found for this driver.",
        });
      }

      // 3. Find all confirmed bookings for this ride
      const bookings = await Booking.find({
        rideId: ride._id,
        bookingStatus: {
          $in: ["confirmed", "ongoing"],
        },
      });

      // 4. Get passenger IDs
      const passengerIds = bookings.map((item) => item.passengerId);

      // 5. Fetch passenger details
      const passengersData = await User.find({
        _id: { $in: passengerIds },
      }).select("name email profileImage");

      // 6. Fetch all related ride requests
      const rideRequestIds = bookings.map((item) => item.rideRequestId);

      const rideRequests = await RideRequest.find({
        _id: { $in: rideRequestIds },
      }).select(
        "pickupLocation dropLocation seatsRequested fare departureTime",
      );

      // 7. Combine booking, passenger and request details
      const passengers = bookings.map((item) => {
        const passenger = passengersData.find(
          (user) => user._id.toString() === item.passengerId.toString(),
        );

        const rideRequest = rideRequests.find(
          (request) => request._id.toString() === item.rideRequestId.toString(),
        );

        return {
          bookingId: item._id,
          passenger,
          seatsBooked: item.seatsBooked,
          fare: item.fare,
          bookingStatus: item.bookingStatus,
          pickupLocation: rideRequest?.pickupLocation || null,
          dropLocation: rideRequest?.dropLocation || null,
        };
      });

      return res.status(200).json({
        success: true,
        message: "Active ride fetched successfully.",
        data: {
          ride,
          passengers,
          totalPassengers: passengers.length,
        },
      });
    } catch (error) {
      console.error("Get driver active ride error:", error);

      return res.status(500).json({
        success: false,
        message: error.message || "Failed to fetch active ride.",
      });
    }
  }

  async driverCompletedRides(req, res) {
    const session = await mongoose.startSession();

    try {
      const driverId = req.user.id;
      const { bookingId } = req.params;

      if (
        !mongoose.Types.ObjectId.isValid(bookingId) ||
        !mongoose.Types.ObjectId.isValid(driverId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking or driver ID.",
        });
      }

      const bookingObjectId = new mongoose.Types.ObjectId(bookingId);
      const driverObjectId = new mongoose.Types.ObjectId(driverId);

      let completedRide;
      let passengerBookings = [];

      const completedAt = new Date();

      await session.withTransaction(async () => {
        // 1. FIND BOOKING AND VERIFY DRIVER

        const bookingData = await Booking.aggregate([
          {
            $match: {
              _id: bookingObjectId,
              bookingStatus: "confirmed",
            },
          },
          {
            $lookup: {
              from: Ride.collection.name,
              localField: "rideId",
              foreignField: "_id",
              as: "ride",
            },
          },
          {
            $unwind: "$ride",
          },
          {
            $match: {
              "ride.driverId": driverObjectId,
            },
          },
          {
            $project: {
              rideId: "$ride._id",
              rideStatus: "$ride.status",
            },
          },
          { $limit: 1 },
        ]).session(session);

        if (!bookingData.length) {
          throw new Error("BOOKING_NOT_FOUND");
        }

        const { rideId, rideStatus } = bookingData[0];

        // 2. CHECK RIDE STATUS

        if (rideStatus === "completed") {
          throw new Error("RIDE_ALREADY_COMPLETED");
        }

        if (!["scheduled", "ongoing"].includes(rideStatus)) {
          throw new Error("RIDE_CANNOT_BE_COMPLETED");
        }

        // 3. COMPLETE RIDE

        const rideUpdate = await Ride.updateOne(
          {
            _id: rideId,
            driverId: driverObjectId,
            status: { $in: ["scheduled", "ongoing"] },
          },
          {
            $set: {
              status: "completed",
              completedAt,
            },
          },
          { session },
        );

        if (rideUpdate.modifiedCount !== 1) {
          throw new Error("RIDE_UPDATE_FAILED");
        }

        // 4. UPDATE ALL CONFIRMED BOOKINGS
        // Do not mark bookings completed until payment succeeds.

        await Booking.updateMany(
          {
            rideId,
            bookingStatus: "confirmed",
          },
          {
            $set: {
              tripCompletedAt: completedAt,
              paymentStatus: "pending",
            },
          },
          { session },
        );

        // 5. FETCH ALL PASSENGER BOOKINGS

        passengerBookings = await Booking.find({
          rideId,
          bookingStatus: "confirmed",
        })
          .select("_id passengerId rideId fare seatsBooked paymentStatus")
          .session(session)
          .lean();

        // 6. FETCH COMPLETED RIDE

        completedRide = await Ride.findById(rideId).session(session).lean();
      });

      // TRANSACTION HAS COMMITTED.
      // SEND SOCKET NOTIFICATIONS AFTER COMMIT.

      const io = req.app.get("io");

      if (io) {
        passengerBookings.forEach((booking) => {
          io.to(`user:${booking.passengerId.toString()}`).emit(
            "rideCompleted",
            {
              bookingId: booking._id,
              rideId: booking.rideId,
              fare: booking.fare,
              seatsBooked: booking.seatsBooked,
              paymentStatus: "pending",
              message: "Your ride is completed. Please complete your payment.",
            },
          );
        });
      }

      return res.status(200).json({
        success: true,
        message: "Ride completed. Passenger payments are now pending.",
        data: {
          ride: completedRide,
          passengers: passengerBookings,
          totalPassengers: passengerBookings.length,
        },
      });
    } catch (error) {
      console.error("Complete Ride Error:", error);

      const errors = {
        BOOKING_NOT_FOUND: {
          status: 404,
          message: "Booking not found or you are not authorized.",
        },
        RIDE_ALREADY_COMPLETED: {
          status: 400,
          message: "This ride is already completed.",
        },
        RIDE_CANNOT_BE_COMPLETED: {
          status: 400,
          message: "This ride cannot be completed.",
        },
        RIDE_UPDATE_FAILED: {
          status: 400,
          message: "Unable to complete ride.",
        },
      };

      const knownError = errors[error.message];

      return res.status(knownError?.status || 500).json({
        success: false,
        message: knownError?.message || "Internal server error.",
      });
    } finally {
      await session.endSession();
    }
  }

  async getDriverAllRides(req, res) {
    try {
      // 1. Validate driver ID
      const driverId = req.user.id;

      if (!mongoose.Types.ObjectId.isValid(driverId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid driver ID.",
        });
      }

      const driverObjectId = new mongoose.Types.ObjectId(driverId);

      // 2. Query parameters
      const { status = "all", search = "", page = 1, limit = 10 } = req.query;

      const allowedStatuses = [
        "all",
        "upcoming",
        "ongoing",
        "completed",
        "cancelled",
        "rejected"
      ];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid ride status.",
        });
      }

      // 3. Pagination
      const pageNumber = Math.max(1, Number(page) || 1);

      const limitNumber = Math.min(50, Math.max(1, Number(limit) || 10));

      const skip = (pageNumber - 1) * limitNumber;

      // 4. Aggregation pipeline
      const pipeline = [
        // ----------------------------------
        // LOOKUP RIDE REQUEST
        // ----------------------------------
        {
          $lookup: {
            from: "riderequests",
            localField: "rideRequestId",
            foreignField: "_id",
            as: "rideRequestId",
          },
        },
        {
          $unwind: "$rideRequestId",
        },

        // ----------------------------------
        // FILTER LOGGED-IN DRIVER
        // ----------------------------------
        {
          $match: {
            "rideRequestId.driverId": driverObjectId,
          },
        },

        // ----------------------------------
        // LOOKUP RIDE DETAILS
        // ----------------------------------
        {
          $lookup: {
            from: "rides",
            localField: "rideId",
            foreignField: "_id",
            as: "rideId",
          },
        },
        {
          $unwind: {
            path: "$rideId",
            preserveNullAndEmptyArrays: true,
          },
        },

        // ----------------------------------
        // LOOKUP PASSENGER DETAILS
        // ----------------------------------
        {
          $lookup: {
            from: "users",
            localField: "passengerId",
            foreignField: "_id",
            pipeline: [
              {
                $project: {
                  name: 1,
                  email: 1,
                  phone: 1,
                  image: 1,
                },
              },
            ],
            as: "passenger",
          },
        },
        {
          $unwind: {
            path: "$passenger",
            preserveNullAndEmptyArrays: true,
          },
        },

        // ----------------------------------
        // LOOKUP PAYMENT DETAILS
        // ----------------------------------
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

        // ----------------------------------
        // CALCULATE RIDE CATEGORY
        // ----------------------------------
        {
          $addFields: {
            rideCategory: {
              $switch: {
                branches: [
                  // Cancelled
                  {
                    case: {
                      $eq: ["$bookingStatus", "cancelled"],
                    },
                    then: "cancelled",
                  },

                  // rejected
                  {
                    case: {
                      $eq: ["$bookingStatus", "rejected"],
                    },
                    then: "rejected",
                  },

                  // Completed
                  {
                    case: {
                      $or: [
                        {
                          $eq: ["$bookingStatus", "completed"],
                        },
                        {
                          $eq: ["$rideId.status", "completed"],
                        },
                      ],
                    },
                    then: "completed",
                  },

                  // Ongoing
                  {
                    case: {
                      $or: [
                        {
                          $eq: ["$bookingStatus", "ongoing"],
                        },
                        {
                          $in: ["$rideId.status", ["in-progress", "ongoing"]],
                        },
                      ],
                    },
                    then: "ongoing",
                  },

                  // Upcoming
                  {
                    case: {
                      $eq: ["$bookingStatus", "confirmed"],
                    },
                    then: "upcoming",
                  },
                ],
                default: "unknown",
              },
            },
          },
        },
      ];

      // ----------------------------------
      // SEARCH FILTER
      // ----------------------------------
      if (search.trim()) {
        const escapedSearch = search
          .trim()
          .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const regex = new RegExp(escapedSearch, "i");

        pipeline.push({
          $match: {
            $or: [
              {
                "passenger.name": regex,
              },
              {
                "rideId.pickupLocation.address": regex,
              },
              {
                "rideId.dropLocation.address": regex,
              },
              {
                $expr: {
                  $regexMatch: {
                    input: { $toString: "$_id" },
                    regex: escapedSearch,
                    options: "i",
                  },
                },
              },
              {
                $expr: {
                  $regexMatch: {
                    input: { $toString: "$rideId._id" },
                    regex: escapedSearch,
                    options: "i",
                  },
                },
              },
            ],
          },
        });
      }

      // ----------------------------------
      // FACET: COUNTS + FILTER + PAGINATION
      // ----------------------------------
      pipeline.push({
        $facet: {
          // Count all categories
          counts: [
            {
              $group: {
                _id: "$rideCategory",
                count: {
                  $sum: 1,
                },
              },
            },
          ],

          // Total records for selected tab
          total: [
            ...(status !== "all"
              ? [
                  {
                    $match: {
                      rideCategory: status,
                    },
                  },
                ]
              : []),

            {
              $count: "total",
            },
          ],

          // Return selected category rides
          rides: [
            ...(status !== "all"
              ? [
                  {
                    $match: {
                      rideCategory: status,
                    },
                  },
                ]
              : []),

            {
              $sort: {
                "rideId.departureTime": -1,
                createdAt: -1,
              },
            },

            {
              $skip: skip,
            },

            {
              $limit: limitNumber,
            },
          ],
        },
      });

      // ----------------------------------
      // EXECUTE AGGREGATION
      // ----------------------------------
      const result = await Booking.aggregate(pipeline);

      const response = result[0] || {
        counts: [],
        total: [],
        rides: [],
      };

      // ----------------------------------
      // FORMAT CATEGORY COUNTS
      // ----------------------------------
      const counts = {
        all: 0,
        upcoming: 0,
        ongoing: 0,
        completed: 0,
        cancelled: 0,
      };

      response.counts.forEach((item) => {
        if (Object.prototype.hasOwnProperty.call(counts, item._id)) {
          counts[item._id] = item.count;
        }
      });

      counts.all = response.counts.reduce((sum, item) => sum + item.count, 0);

      // ----------------------------------
      // PAGINATION DETAILS
      // ----------------------------------
      const totalRides = response.total[0]?.total || 0;

      // ----------------------------------
      // SUCCESS RESPONSE
      // ----------------------------------
      return res.status(200).json({
        success: true,
        message: "Driver rides fetched successfully.",

        counts,

        pagination: {
          currentPage: pageNumber,
          limit: limitNumber,
          totalRides,
          totalPages: Math.ceil(totalRides / limitNumber),
        },

        data: response.rides,
      });
    } catch (error) {
      console.error("Get driver rides error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch driver rides.",
        error: error.message,
      });
    }
  }

  //   async getDriverMyRides(req, res) {
  //   try {
  //     // 1. Validate driver ID
  //     const driverId = req.user.id;

  //     if (!mongoose.Types.ObjectId.isValid(driverId)) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Invalid driver ID.",
  //       });
  //     }

  //     const driverObjectId = new mongoose.Types.ObjectId(driverId);

  //     // 2. Query parameters
  //     const { status = "all", search = "", page = 1, limit = 10 } = req.query;

  //     const allowedStatuses = [
  //       "all",
  //       "upcoming",
  //       "ongoing",
  //       "completed",
  //       "cancelled",
  //     ];

  //     if (!allowedStatuses.includes(status)) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Invalid ride status.",
  //       });
  //     }

  //     // 3. Pagination
  //     const pageNumber = Math.max(1, Number(page) || 1);

  //     const limitNumber = Math.min(50, Math.max(1, Number(limit) || 10));

  //     const skip = (pageNumber - 1) * limitNumber;

  //     // 4. Aggregation pipeline
  //     const pipeline = [
  //       // ----------------------------------
  //       // LOOKUP RIDE REQUEST
  //       // ----------------------------------
  //       {
  //         $lookup: {
  //           from: "riderequests",
  //           localField: "rideRequestId",
  //           foreignField: "_id",
  //           as: "rideRequestId",
  //         },
  //       },
  //       {
  //         $unwind: "$rideRequestId",
  //       },

  //       // ----------------------------------
  //       // FILTER LOGGED-IN DRIVER
  //       // ----------------------------------
  //       {
  //         $match: {
  //           "rideRequestId.driverId": driverObjectId,
  //         },
  //       },

  //       // ----------------------------------
  //       // LOOKUP RIDE DETAILS
  //       // ----------------------------------
  //       {
  //         $lookup: {
  //           from: "rides",
  //           localField: "rideId",
  //           foreignField: "_id",
  //           as: "rideId",
  //         },
  //       },
  //       {
  //         $unwind: {
  //           path: "$rideId",
  //           preserveNullAndEmptyArrays: true,
  //         },
  //       },

  //       // ----------------------------------
  //       // LOOKUP PASSENGER DETAILS
  //       // ----------------------------------
  //       {
  //         $lookup: {
  //           from: "users",
  //           localField: "passengerId",
  //           foreignField: "_id",
  //           pipeline: [
  //             {
  //               $project: {
  //                 name: 1,
  //                 email: 1,
  //                 phone: 1,
  //                 image: 1,
  //               },
  //             },
  //           ],
  //           as: "passenger",
  //         },
  //       },
  //       {
  //         $unwind: {
  //           path: "$passenger",
  //           preserveNullAndEmptyArrays: true,
  //         },
  //       },

  //       // ----------------------------------
  //       // LOOKUP PAYMENT DETAILS
  //       // ----------------------------------
  //       {
  //         $lookup: {
  //           from: "payments",
  //           localField: "_id",
  //           foreignField: "bookingId",
  //           as: "payment",
  //         },
  //       },
  //       {
  //         $unwind: {
  //           path: "$payment",
  //           preserveNullAndEmptyArrays: true,
  //         },
  //       },

  //       // ----------------------------------
  //       // CALCULATE RIDE CATEGORY
  //       // ----------------------------------
  //       {
  //         $addFields: {
  //           rideCategory: {
  //             $switch: {
  //               branches: [
  //                 // Cancelled
  //                 {
  //                   case: {
  //                     $eq: ["$bookingStatus", "cancelled"],
  //                   },
  //                   then: "cancelled",
  //                 },

  //                 // Completed
  //                 {
  //                   case: {
  //                     $or: [
  //                       {
  //                         $eq: ["$bookingStatus", "completed"],
  //                       },
  //                       {
  //                         $eq: ["$rideId.status", "completed"],
  //                       },
  //                     ],
  //                   },
  //                   then: "completed",
  //                 },

  //                 // Ongoing
  //                 {
  //                   case: {
  //                     $or: [
  //                       {
  //                         $eq: ["$bookingStatus", "ongoing"],
  //                       },
  //                       {
  //                         $in: ["$rideId.status", ["in-progress", "ongoing"]],
  //                       },
  //                     ],
  //                   },
  //                   then: "ongoing",
  //                 },

  //                 // Upcoming
  //                 {
  //                   case: {
  //                     $eq: ["$bookingStatus", "confirmed"],
  //                   },
  //                   then: "upcoming",
  //                 },
  //               ],
  //               default: "unknown",
  //             },
  //           },
  //         },
  //       },
  //     ];

  //     // ----------------------------------
  //     // SEARCH FILTER
  //     // ----------------------------------
  //     if (search.trim()) {
  //       const escapedSearch = search
  //         .trim()
  //         .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  //       const regex = new RegExp(escapedSearch, "i");

  //       pipeline.push({
  //         $match: {
  //           $or: [
  //             {
  //               "passenger.name": regex,
  //             },
  //             {
  //               "rideId.pickupLocation.address": regex,
  //             },
  //             {
  //               "rideId.dropLocation.address": regex,
  //             },
  //             {
  //               $expr: {
  //                 $regexMatch: {
  //                   input: { $toString: "$_id" },
  //                   regex: escapedSearch,
  //                   options: "i",
  //                 },
  //               },
  //             },
  //             {
  //               $expr: {
  //                 $regexMatch: {
  //                   input: { $toString: "$rideId._id" },
  //                   regex: escapedSearch,
  //                   options: "i",
  //                 },
  //               },
  //             },
  //           ],
  //         },
  //       });
  //     }

  //     // ----------------------------------
  //     // FACET: COUNTS + FILTER + PAGINATION
  //     // ----------------------------------
  //     pipeline.push({
  //       $facet: {
  //         // Count all categories
  //         counts: [
  //           {
  //             $group: {
  //               _id: "$rideCategory",
  //               count: {
  //                 $sum: 1,
  //               },
  //             },
  //           },
  //         ],

  //         // Total records for selected tab
  //         total: [
  //           ...(status !== "all"
  //             ? [
  //                 {
  //                   $match: {
  //                     rideCategory: status,
  //                   },
  //                 },
  //               ]
  //             : []),

  //           {
  //             $count: "total",
  //           },
  //         ],

  //         // Return selected category rides
  //         rides: [
  //           ...(status !== "all"
  //             ? [
  //                 {
  //                   $match: {
  //                     rideCategory: status,
  //                   },
  //                 },
  //               ]
  //             : []),

  //           {
  //             $sort: {
  //               "rideId.departureTime": -1,
  //               createdAt: -1,
  //             },
  //           },

  //           {
  //             $skip: skip,
  //           },

  //           {
  //             $limit: limitNumber,
  //           },
  //         ],
  //       },
  //     });

  //     // ----------------------------------
  //     // EXECUTE AGGREGATION
  //     // ----------------------------------
  //     const result = await Booking.aggregate(pipeline);

  //     const response = result[0] || {
  //       counts: [],
  //       total: [],
  //       rides: [],
  //     };

  //     // ----------------------------------
  //     // FORMAT CATEGORY COUNTS
  //     // ----------------------------------
  //     const counts = {
  //       all: 0,
  //       upcoming: 0,
  //       ongoing: 0,
  //       completed: 0,
  //       cancelled: 0,
  //     };

  //     response.counts.forEach((item) => {
  //       if (Object.prototype.hasOwnProperty.call(counts, item._id)) {
  //         counts[item._id] = item.count;
  //       }
  //     });

  //     counts.all = response.counts.reduce((sum, item) => sum + item.count, 0);

  //     // ----------------------------------
  //     // PAGINATION DETAILS
  //     // ----------------------------------
  //     const totalRides = response.total[0]?.total || 0;

  //     // ----------------------------------
  //     // SUCCESS RESPONSE
  //     // ----------------------------------
  //     return res.status(200).json({
  //       success: true,
  //       message: "Driver rides fetched successfully.",

  //       counts,

  //       pagination: {
  //         currentPage: pageNumber,
  //         limit: limitNumber,
  //         totalRides,
  //         totalPages: Math.ceil(totalRides / limitNumber),
  //       },

  //       data: response.rides,
  //     });
  //   } catch (error) {
  //     console.error("Get driver rides error:", error);

  //     return res.status(500).json({
  //       success: false,
  //       message: "Failed to fetch driver rides.",
  //       error: error.message,
  //     });
  //   }
  // }

  //   async getCurrentRide(req, res) {
  //     try {
  //       if (!mongoose.Types.ObjectId.isValid(req.user.id)) {
  //         return res.status(400).json({
  //           success: false,
  //           message: "Invalid passenger ID.",
  //         });
  //       }

  //       const passengerId = new mongoose.Types.ObjectId(
  //         req.user.id
  //       );

  //       const currentRide = await Booking.aggregate([
  //         {
  //           $match: {
  //             passengerId,
  //             bookingStatus: "confirmed",
  //           },
  //         },

  //         {
  //           $lookup: {
  //             from: "rides",
  //             localField: "rideId",
  //             foreignField: "_id",
  //             as: "rideId",
  //           },
  //         },
  //         {
  //           $unwind: {
  //             path: "$rideId",
  //             preserveNullAndEmptyArrays: true,
  //           },
  //         },

  //         {
  //           $lookup: {
  //             from: "riderequests",
  //             localField: "rideRequestId",
  //             foreignField: "_id",
  //             as: "rideRequestId",
  //           },
  //         },
  //         {
  //           $unwind: {
  //             path: "$rideRequestId",
  //             preserveNullAndEmptyArrays: true,
  //           },
  //         },

  //         {
  //           $lookup: {
  //             from: "users",
  //             let: {
  //               driverId: "$rideRequestId.driverId",
  //             },
  //             pipeline: [
  //               {
  //                 $match: {
  //                   $expr: {
  //                     $eq: ["$_id", "$$driverId"],
  //                   },
  //                 },
  //               },
  //               {
  //                 $project: {
  //                   name: 1,
  //                   email: 1,
  //                   phone: 1,
  //                   image: 1,
  //                   isVerified: 1,
  //                   vehicleDetails: 1,
  //                 },
  //               },
  //             ],
  //             as: "driver",
  //           },
  //         },
  //         {
  //           $unwind: {
  //             path: "$driver",
  //             preserveNullAndEmptyArrays: true,
  //           },
  //         },

  //         {
  //           $lookup: {
  //             from: "payments",
  //             localField: "_id",
  //             foreignField: "bookingId",
  //             as: "payment",
  //           },
  //         },
  //         {
  //           $unwind: {
  //             path: "$payment",
  //             preserveNullAndEmptyArrays: true,
  //           },
  //         },

  //         {
  //           $sort: {
  //             createdAt: -1,
  //           },
  //         },

  //         {
  //           $limit: 1,
  //         },
  //       ]);

  //       return res.status(200).json({
  //         success: true,
  //         message: currentRide.length
  //           ? "Current ride fetched successfully."
  //           : "No current ride found.",
  //         data: currentRide[0] || null,
  //       });

  //     } catch (error) {
  //       console.error("Get current ride error:", error);

  //       return res.status(500).json({
  //         success: false,
  //         message: "Failed to fetch current ride.",
  //       });
  //     }
  //   }

  //     async getMyBookings(req, res) {
  //       try {
  //         const passengerId = new mongoose.Types.ObjectId(req.user.id);

  //         const bookings = await Booking.aggregate([
  //           {
  //             $match: { passengerId },
  //           },

  //           // Get ride details
  //           {
  //             $lookup: {
  //               from: "rides",
  //               localField: "rideId",
  //               foreignField: "_id",
  //               as: "rideId",
  //             },
  //           },
  //           {
  //             $unwind: {
  //               path: "$rideId",
  //               preserveNullAndEmptyArrays: true,
  //             },
  //           },

  //           // Get ride request details
  //           {
  //             $lookup: {
  //               from: "riderequests",
  //               localField: "rideRequestId",
  //               foreignField: "_id",
  //               as: "rideRequestId",
  //             },
  //           },
  //           {
  //             $unwind: {
  //               path: "$rideRequestId",
  //               preserveNullAndEmptyArrays: true,
  //             },
  //           },

  //           // Get driver details separately
  //           {
  //             $lookup: {
  //               from: "users",
  //               let: { driverId: "$rideRequestId.driverId" },
  //               pipeline: [
  //                 {
  //                   $match: {
  //                     $expr: {
  //                       $eq: ["$_id", "$$driverId"],
  //                     },
  //                   },
  //                 },
  //                 {
  //                   $project: {
  //                     name: 1,
  //                     email: 1,
  //                     phone: 1,
  //                     image: 1,
  //                     isVerified: 1,
  //                     vehicleDetails: 1,
  //                   },
  //                 },
  //               ],
  //               as: "driver",
  //             },
  //           },
  //           {
  //             $unwind: {
  //               path: "$driver",
  //               preserveNullAndEmptyArrays: true,
  //             },
  //           },

  //           {
  //             $sort: { createdAt: -1 },
  //           },
  //         ]);

  //         return res.status(200).json({
  //           success: true,
  //           message: "Your bookings fetched successfully.",
  //           totalBookings: bookings.length,
  //           data: bookings,
  //         });
  //       } catch (error) {
  //         console.error("Get my bookings error:", error);

  //         return res.status(500).json({
  //           success: false,
  //           message: "Failed to fetch your bookings.",
  //         });
  //       }
  //     }

  async getDriverMyRides(req, res) {
  try {
    // 1. Validate driver ID
    const driverId = req.user.id;

    if (!mongoose.Types.ObjectId.isValid(driverId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid driver ID.",
      });
    }

    const driverObjectId = new mongoose.Types.ObjectId(driverId);

    // 2. Query parameters
    const {
      status = "all",
      search = "",
      page = 1,
      limit = 10,
    } = req.query;

    const allowedStatuses = [
      "all",
      "pending",
      "accepted",
      "upcoming",
      "ongoing",
      "rejected",
      "cancelled",
      "completed",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ride status.",
      });
    }

    // Treat upcoming as accepted
    const selectedStatus =
      status === "upcoming" ? "accepted" : status;

    // 3. Pagination
    const pageNumber = Math.max(1, Number(page) || 1);
    const limitNumber = Math.min(50, Math.max(1, Number(limit) || 10));
    const skip = (pageNumber - 1) * limitNumber;

    // 4. Escape search text
    const escapedSearch = search
      .trim()
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const searchRegex = new RegExp(escapedSearch, "i");

    // 5. Main aggregation pipeline
    const pipeline = [
      // Start from all ride requests of this driver
      {
        $match: {
          driverId: driverObjectId,
        },
      },

      // Lookup booking
      {
        $lookup: {
          from: "bookings",
          let: {
            requestId: "$_id",
          },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: ["$rideRequestId", "$$requestId"],
                },
              },
            },
            {
              $sort: {
                createdAt: -1,
              },
            },
            {
              $limit: 1,
            },
          ],
          as: "booking",
        },
      },

      {
        $unwind: {
          path: "$booking",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Lookup ride details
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

      // Lookup passenger
      {
        $lookup: {
          from: "users",
          localField: "passengerId",
          foreignField: "_id",
          pipeline: [
            {
              $project: {
                name: 1,
                email: 1,
                phone: 1,
                image: 1,
              },
            },
          ],
          as: "passenger",
        },
      },

      {
        $unwind: {
          path: "$passenger",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Lookup latest payment
      {
        $lookup: {
          from: "payments",
          localField: "booking._id",
          foreignField: "bookingId",
          pipeline: [
            {
              $sort: {
                createdAt: -1,
              },
            },
            {
              $limit: 1,
            },
          ],
          as: "payment",
        },
      },

      {
        $unwind: {
          path: "$payment",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Calculate ride category
      {
        $addFields: {
          rideCategory: {
            $switch: {
              branches: [
                // Pending request
                {
                  case: {
                    $eq: ["$status", "pending"],
                  },
                  then: "pending",
                },

                // Rejected request
                {
                  case: {
                    $eq: ["$status", "rejected"],
                  },
                  then: "rejected",
                },

                // Cancelled request or booking
                {
                  case: {
                    $or: [
                      { $eq: ["$status", "cancelled"] },
                      {
                        $eq: [
                          "$booking.bookingStatus",
                          "cancelled",
                        ],
                      },
                    ],
                  },
                  then: "cancelled",
                },

                // Completed booking or ride
                {
                  case: {
                    $or: [
                      {
                        $eq: [
                          "$booking.bookingStatus",
                          "completed",
                        ],
                      },
                      {
                        $eq: ["$ride.status", "completed"],
                      },
                    ],
                  },
                  then: "completed",
                },

                // Ongoing ride
                {
                  case: {
                    $or: [
                      {
                        $eq: [
                          "$booking.bookingStatus",
                          "ongoing",
                        ],
                      },
                      {
                        $in: [
                          "$ride.status",
                          ["in-progress", "ongoing"],
                        ],
                      },
                    ],
                  },
                  then: "ongoing",
                },

                // Accepted request
                {
                  case: {
                    $or: [
                      { $eq: ["$status", "accepted"] },
                      {
                        $eq: [
                          "$booking.bookingStatus",
                          "confirmed",
                        ],
                      },
                    ],
                  },
                  then: "accepted",
                },
              ],
              default: "unknown",
            },
          },
        },
      },

      // Prepare response fields
      {
        $addFields: {
          bookingStatus: "$booking.bookingStatus",

          departureTime: {
            $ifNull: [
              "$departureTime",
              "$ride.departureTime",
            ],
          },
        },
      },
    ];

    // 6. Search filter
    if (escapedSearch) {
      pipeline.push({
        $match: {
          $or: [
            {
              "passenger.name": searchRegex,
            },
            {
              "pickupLocation.address": searchRegex,
            },
            {
              "dropLocation.address": searchRegex,
            },
            {
              "ride.pickupLocation.address": searchRegex,
            },
            {
              "ride.dropLocation.address": searchRegex,
            },
            {
              $expr: {
                $regexMatch: {
                  input: { $toString: "$_id" },
                  regex: escapedSearch,
                  options: "i",
                },
              },
            },
            {
              $expr: {
                $regexMatch: {
                  input: { $toString: "$ride._id" },
                  regex: escapedSearch,
                  options: "i",
                },
              },
            },
          ],
        },
      });
    }

    // 7. Facet: counts, total and rides
    pipeline.push({
      $facet: {
        // Counts for all statuses
        counts: [
          {
            $group: {
              _id: "$rideCategory",
              count: {
                $sum: 1,
              },
            },
          },
        ],

        // Total records for selected status
        total: [
          ...(selectedStatus !== "all"
            ? [
                {
                  $match: {
                    rideCategory: selectedStatus,
                  },
                },
              ]
            : []),

          {
            $count: "total",
          },
        ],

        // Paginated rides
        rides: [
          ...(selectedStatus !== "all"
            ? [
                {
                  $match: {
                    rideCategory: selectedStatus,
                  },
                },
              ]
            : []),

          {
            $sort: {
              departureTime: -1,
              createdAt: -1,
            },
          },

          {
            $skip: skip,
          },

          {
            $limit: limitNumber,
          },
        ],
      },
    });

    // 8. Execute aggregation
    const result = await RideRequest.aggregate(pipeline);

    const response = result[0] || {
      counts: [],
      total: [],
      rides: [],
    };

    // 9. Format counts
    const counts = {
      all: 0,
      pending: 0,
      accepted: 0,
      upcoming: 0,
      ongoing: 0,
      rejected: 0,
      cancelled: 0,
      completed: 0,
    };

    response.counts.forEach((item) => {
      if (
        Object.prototype.hasOwnProperty.call(counts, item._id)
      ) {
        counts[item._id] = item.count;
      }
    });

    counts.all = response.counts.reduce(
      (sum, item) => sum + item.count,
      0
    );

    // Upcoming is an alias for accepted
    counts.upcoming = counts.accepted;

    // 10. Pagination
    const totalRides = response.total[0]?.total || 0;

    // 11. Success response
    return res.status(200).json({
      success: true,
      message: "Driver rides fetched successfully.",

      counts,

      pagination: {
        currentPage: pageNumber,
        limit: limitNumber,
        totalRides,
        totalPages: Math.ceil(totalRides / limitNumber),
      },

      data: response.rides,
    });
  } catch (error) {
    console.error("Get driver rides error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch driver rides.",
      error: error.message,
    });
  }
}

   async completeRide(req, res) {
    const session = await mongoose.startSession();

    try {
      const driverId = req.user.id;
      const { bookingId } = req.params;

      if (
        !mongoose.Types.ObjectId.isValid(bookingId) ||
        !mongoose.Types.ObjectId.isValid(driverId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking or driver ID.",
        });
      }

      const bookingObjectId = new mongoose.Types.ObjectId(bookingId);
      const driverObjectId = new mongoose.Types.ObjectId(driverId);

      let completedRide;
      let passengerBookings = [];

      const completedAt = new Date();

      await session.withTransaction(async () => {
        // 1. FIND BOOKING AND VERIFY DRIVER

        const bookingData = await Booking.aggregate([
          {
            $match: {
              _id: bookingObjectId,
              bookingStatus: "confirmed",
            },
          },
          {
            $lookup: {
              from: Ride.collection.name,
              localField: "rideId",
              foreignField: "_id",
              as: "ride",
            },
          },
          {
            $unwind: "$ride",
          },
          {
            $match: {
              "ride.driverId": driverObjectId,
            },
          },
          {
            $project: {
              rideId: "$ride._id",
              rideStatus: "$ride.status",
            },
          },
          { $limit: 1 },
        ]).session(session);

        if (!bookingData.length) {
          throw new Error("BOOKING_NOT_FOUND");
        }

        const { rideId, rideStatus } = bookingData[0];

        // 2. CHECK RIDE STATUS

        if (rideStatus === "completed") {
          throw new Error("RIDE_ALREADY_COMPLETED");
        }

        if (!["scheduled", "ongoing"].includes(rideStatus)) {
          throw new Error("RIDE_CANNOT_BE_COMPLETED");
        }

        // 3. COMPLETE RIDE

        const rideUpdate = await Ride.updateOne(
          {
            _id: rideId,
            driverId: driverObjectId,
            status: { $in: ["scheduled", "ongoing"] },
          },
          {
            $set: {
              status: "completed",
              completedAt,
            },
          },
          { session },
        );

        if (rideUpdate.modifiedCount !== 1) {
          throw new Error("RIDE_UPDATE_FAILED");
        }

        // 4. UPDATE ALL CONFIRMED BOOKINGS
        // Do not mark bookings completed until payment succeeds.

        await Booking.updateMany(
          {
            rideId,
            bookingStatus: "confirmed",
          },
          {
            $set: {
              tripCompletedAt: completedAt,
              paymentStatus: "pending",
            },
          },
          { session },
        );

        // 5. FETCH ALL PASSENGER BOOKINGS

        passengerBookings = await Booking.find({
          rideId,
          bookingStatus: "confirmed",
        })
          .select("_id passengerId rideId fare seatsBooked paymentStatus")
          .session(session)
          .lean();

        // 6. FETCH COMPLETED RIDE

        completedRide = await Ride.findById(rideId).session(session).lean();
      });

      // TRANSACTION HAS COMMITTED.
      // SEND SOCKET NOTIFICATIONS AFTER COMMIT.

      const io = req.app.get("io");

      if (io) {
        passengerBookings.forEach((booking) => {
          io.to(`user:${booking.passengerId.toString()}`).emit(
            "rideCompleted",
            {
              bookingId: booking._id,
              rideId: booking.rideId,
              fare: booking.fare,
              seatsBooked: booking.seatsBooked,
              paymentStatus: "pending",
              message: "Your ride is completed. Please complete your payment.",
            },
          );
        });
      }

      return res.status(200).json({
        success: true,
        message: "Ride completed. Passenger payments are now pending.",
        data: {
          ride: completedRide,
          passengers: passengerBookings,
          totalPassengers: passengerBookings.length,
        },
      });
    } catch (error) {
      console.error("Complete Ride Error:", error);

      const errors = {
        BOOKING_NOT_FOUND: {
          status: 404,
          message: "Booking not found or you are not authorized.",
        },
        RIDE_ALREADY_COMPLETED: {
          status: 400,
          message: "This ride is already completed.",
        },
        RIDE_CANNOT_BE_COMPLETED: {
          status: 400,
          message: "This ride cannot be completed.",
        },
        RIDE_UPDATE_FAILED: {
          status: 400,
          message: "Unable to complete ride.",
        },
      };

      const knownError = errors[error.message];

      return res.status(knownError?.status || 500).json({
        success: false,
        message: knownError?.message || "Internal server error.",
      });
    } finally {
      await session.endSession();
    }
  }

}

module.exports = new DriverRidesController();
