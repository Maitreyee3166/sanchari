const Booking = require("../../models/Booking");
const DriverAvailability = require("../../models/DriverAvailability");
const mongoose = require("mongoose");
const httpStatusCode = require("../../utils/httpStatusCode");
const User = require("../../models/User");
const RideRequest = require("../../models/RideRequest");
const Ride = require("../../models/Ride");
const Review = require("../../models/Review");

class DriverController {
  // async updateAvailability(req, res) {
  //   try {
  //     // 1. Validate driver
  //     if (!req.user?.id || !mongoose.Types.ObjectId.isValid(req.user.id)) {
  //       return res.status(401).json({
  //         success: false,
  //         message: "Unauthorized driver.",
  //       });
  //     }

  //     const driverId = new mongoose.Types.ObjectId(req.user.id);

  //     const { coordinates, totalSeats, isAvailable } = req.body;

  //     // 2. Validate availability
  //     if (typeof isAvailable !== "boolean") {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Valid availability status is required.",
  //       });
  //     }

  //     // 3. Fetch existing availability
  //     const existingAvailability = await DriverAvailability.findOne({
  //       driverId,
  //     });

  //     // =====================================
  //     // DRIVER GOING OFFLINE
  //     // =====================================

  //     if (!isAvailable) {
  //       // Check active booking
  //       const activeBooking = await Booking.findOne({
  //         driverId,
  //         status: { $in: ["accepted", "ongoing"] },
  //       });

  //       if (activeBooking) {
  //         return res.status(400).json({
  //           success: false,
  //           message: "You cannot go offline during an active ride.",
  //         });
  //       }

  //       if (existingAvailability) {
  //         await DriverAvailability.deleteOne({ driverId });
  //       }

  //       return res.status(httpStatusCode.OK).json({
  //         success: true,
  //         message: "You are now offline.",
  //       });
  //     }

  //     // =====================================
  //     // DRIVER GOING ONLINE
  //     // =====================================

  //     // 4. Validate coordinates
  //     if (
  //       !Array.isArray(coordinates) ||
  //       coordinates.length !== 2 ||
  //       !coordinates.every(
  //         (value) => typeof value === "number" && Number.isFinite(value),
  //       ) ||
  //       coordinates[0] < -180 ||
  //       coordinates[0] > 180 ||
  //       coordinates[1] < -90 ||
  //       coordinates[1] > 90
  //     ) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Valid driver coordinates are required.",
  //       });
  //     }

  //     // 5. Validate seats
  //     const seats = Number(totalSeats);

  //     if (!Number.isInteger(seats) || seats < 1) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Valid total seats are required.",
  //       });
  //     }

  //     // 6. Check whether driver has an active booking
  //     const activeBooking = await Booking.findOne({
  //       driverId,
  //       status: { $in: ["accepted", "ongoing"] },
  //     });

  //     // 7. Create or update availability
  //     const availability = await DriverAvailability.findOneAndUpdate(
  //       { driverId },
  //       {
  //         $set: {
  //           currentLocation: {
  //             type: "Point",
  //             coordinates,
  //           },
  //           totalSeats: seats,
  //           isAvailable: !activeBooking,
  //           status: activeBooking ? "onRide" : "available",
  //           lastActiveAt: new Date(),
  //           ...(existingAvailability ? {} : { onlineSince: new Date() }),
  //         },
  //       },
  //       {
  //         new: true,
  //         upsert: true,
  //         runValidators: true,
  //         setDefaultsOnInsert: true,
  //       },
  //     );

  //     return res.status(httpStatusCode.OK).json({
  //       success: true,
  //       message: activeBooking
  //         ? "Driver location updated. You have an active ride."
  //         : "You are now available for ride requests.",
  //       data: availability,
  //     });
  //   } catch (error) {
  //     console.error("Driver availability error:", error);

  //     return res.status(httpStatusCode.SERVER_ERROR).json({
  //       success: false,
  //       message: "Failed to update driver availability.",
  //     });
  //   }
  // }


async updateAvailability(req, res) {
  try {
    // 1. Validate authenticated driver
    if (
      !req.user?.id ||
      !mongoose.Types.ObjectId.isValid(req.user.id)
    ) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized driver.",
      });
    }

    const driverId = new mongoose.Types.ObjectId(req.user.id);

    const { coordinates, totalSeats, isAvailable } = req.body;

    // 2. Validate availability status
    if (typeof isAvailable !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Valid availability status is required.",
      });
    }

    // 3. Find all rides belonging to this driver.
    // Ride.driverId references the User model.
    const driverRideIds = await Ride.distinct("_id", {
      driverId,
    });

    // 4. Find a confirmed booking belonging to one of the driver's rides.
    // Booking does not directly contain driverId.
    const activeBooking = await Booking.findOne({
      rideId: { $in: driverRideIds },
      bookingStatus: "confirmed",
    }).select("_id rideId bookingStatus");

    // =====================================
    // DRIVER GOING OFFLINE
    // =====================================

    if (!isAvailable) {
      if (activeBooking) {
        return res.status(400).json({
          success: false,
          message:
            "You cannot go offline while you have a confirmed booking.",
        });
      }

      await DriverAvailability.deleteOne({ driverId });

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "You are now offline.",
      });
    }

    // =====================================
    // DRIVER GOING ONLINE
    // =====================================

    // 5. Validate coordinates
    // GeoJSON coordinate order: [longitude, latitude].
    if (
      !Array.isArray(coordinates) ||
      coordinates.length !== 2 ||
      !coordinates.every(
        (value) =>
          typeof value === "number" &&
          Number.isFinite(value)
      )
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Coordinates must contain valid longitude and latitude.",
      });
    }

    const [longitude, latitude] = coordinates;

    if (
      longitude < -180 ||
      longitude > 180 ||
      latitude < -90 ||
      latitude > 90
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Longitude or latitude is outside the valid range.",
      });
    }

    // 6. Validate passenger seats
    const seats = Number(totalSeats);

    if (!Number.isInteger(seats) || seats < 1 || seats > 6) {
      return res.status(400).json({
        success: false,
        message: "Valid total seats between 1 and 6 are required.",
      });
    }

    // 7. Prepare GeoJSON current location
    const currentLocation = {
      type: "Point",
      coordinates: [longitude, latitude],
    };

    console.log("DRIVER LOCATION RECEIVED:", {
      driverId: driverId.toString(),
      longitude,
      latitude,
      coordinates,
    });

    // 8. Create or update driver availability
    const availability = await DriverAvailability.findOneAndUpdate(
      { driverId },
      {
        $set: {
          currentLocation,
          totalSeats: seats,
          isAvailable: !activeBooking,
          status: activeBooking ? "onRide" : "available",
          lastActiveAt: new Date(),
        },
        $setOnInsert: {
          onlineSince: new Date(),
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    console.log("DRIVER LOCATION SAVED:", {
      driverId: driverId.toString(),
      coordinates: availability.currentLocation.coordinates,
      isAvailable: availability.isAvailable,
      lastActiveAt: availability.lastActiveAt,
    });

    // 9. Send success response
    return res.status(httpStatusCode.OK).json({
      success: true,
      message: activeBooking
        ? "Location updated. You have a confirmed booking."
        : "You are now available for ride requests.",
      data: availability,
    });
  } catch (error) {
    console.error("Driver availability error:", error);

    return res.status(httpStatusCode.SERVER_ERROR).json({
      success: false,
      message: "Failed to update driver availability.",
      error:
        process.env.NODE_ENV === "development"
          ? error.message
          : undefined,
    });
  }
}


  

async driverDashboard(req, res) {
  try {
    const driverId = new mongoose.Types.ObjectId(req.user.id);

    // 1. Fetch driver profile
    const driver = await User.findById(driverId)
      .select("name email profileImage isVerified")
      .lean();

    // 2. Fetch rides with bookings and passenger details
    const rides = await Ride.aggregate([
      {
        $match: {
          driverId: driverId,
        },
      },
      {
        $sort: {
          createdAt: -1,
        },
      },
      {
        $lookup: {
          from: "bookings",
          let: { rideId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: ["$rideId", "$$rideId"],
                },
              },
            },
            {
              $sort: {
                createdAt: -1,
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
                _id: 0,
                bookingId: "$_id",
                seatsBooked: 1,
                fare: 1,
                status: "$bookingStatus",
                confirmedAt: 1,
                passenger: {
                  _id: "$passenger._id",
                  name: "$passenger.name",
                  email: "$passenger.email",
                  profileImage: "$passenger.profileImage",
                },
              },
            },
          ],
          as: "bookings",
        },
      },
    ]);

    // 3. Collect all booking records
    const allBookings = rides.flatMap((ride) => ride.bookings || []);

    const completedBookings = allBookings.filter(
      (booking) => booking.status === "completed"
    );

    const confirmedBookings = allBookings.filter(
      (booking) => booking.status === "confirmed"
    );

    // 4. Earnings
    const totalEarnings = completedBookings.reduce(
      (total, booking) => total + Number(booking.fare || 0),
      0
    );

    // 5. Average rating
    const ratingData = await Review.aggregate([
      {
        $match: {
          revieweeId: driverId,
        },
      },
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 },
        },
      },
    ]);

    const averageRating = ratingData[0]?.averageRating || 0;
    const totalReviews = ratingData[0]?.totalReviews || 0;

    // 6. Weekly earnings
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const weeklyEarnings = await Booking.aggregate([
      {
        $lookup: {
          from: "rides",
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
          "ride.driverId": driverId,
          bookingStatus: "completed",
          confirmedAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$confirmedAt",
            },
          },
          earnings: { $sum: "$fare" },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    // 7. Monthly earnings
    const now = new Date();

    const monthStart = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );

    const previousMonthStart = new Date(
      now.getFullYear(),
      now.getMonth() - 1,
      1
    );

    const monthlyData = await Booking.aggregate([
      {
        $lookup: {
          from: "rides",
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
          "ride.driverId": driverId,
          bookingStatus: "completed",
          confirmedAt: {
            $gte: previousMonthStart,
          },
        },
      },
      {
        $group: {
          _id: {
            $cond: [
              { $gte: ["$confirmedAt", monthStart] },
              "currentMonth",
              "previousMonth",
            ],
          },
          earnings: { $sum: "$fare" },
        },
      },
    ]);

    const monthlyEarnings =
      monthlyData.find((item) => item._id === "currentMonth")?.earnings || 0;

    const previousMonthEarnings =
      monthlyData.find((item) => item._id === "previousMonth")?.earnings || 0;

    // 8. Response
    return res.status(200).json({
      success: true,
      message: "Driver dashboard fetched successfully",

      profile: driver || null,

      dashboard: {
        totalEarnings,
        completedRides: completedBookings.length,
        upcomingRides: confirmedBookings.length,
        averageRating: Number(averageRating.toFixed(1)),
        totalReviews,
        monthlyEarnings,
        previousMonthEarnings,
      },

      weeklyEarnings,
      rides,
    });

  } catch (error) {
    console.error("Driver Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch driver dashboard",
      error: error.message,
    });
  }
}


  // async acceptRideRequest(req, res) {
  //   const session = await mongoose.startSession();

  //   try {
  //     const driverId = req.user.id;
  //     const { rideRequestId } = req.params;

  //     if (!rideRequestId) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Ride request ID is required.",
  //       });
  //     }

  //     let acceptedRequest;
  //     let acceptedRide;
  //     let booking;
  //     let existingPassengers = [];

  //     await session.withTransaction(async () => {
  //       // 1. Find pending request that has not expired
  //       const rideRequest = await RideRequest.findOne({
  //         _id: rideRequestId,
  //         driverId,
  //         status: "pending",
  //         expiresAt: { $gt: new Date() },
  //       }).session(session);

  //       if (!rideRequest) {
  //         const error = new Error(
  //           "Ride request has expired or is no longer available.",
  //         );
  //         error.status = 400;
  //         throw error;
  //       }

  //       // 2. Check driver availability
  //       const availability = await DriverAvailability.findOne({
  //         driverId,
  //         isAvailable: true,
  //       }).session(session);

  //       if (!availability) {
  //         const error = new Error("Driver is currently unavailable.");
  //         error.status = 400;
  //         throw error;
  //       }

  //       // 3. Check active ride
  //       const activeRide = await Ride.findOne({
  //         driverId,
  //         status: { $in: ["scheduled", "ongoing"] },
  //       }).session(session);

  //       if (
  //         activeRide &&
  //         (!rideRequest.rideId ||
  //           activeRide._id.toString() !== rideRequest.rideId.toString())
  //       ) {
  //         const error = new Error(
  //           "You already have an active ride. Complete it before accepting another ride.",
  //         );
  //         error.status = 409;
  //         throw error;
  //       }

  //       // 4. Existing ride or new ride
  //       if (rideRequest.rideId) {
  //         // EXISTING RIDE
  //         const ride = await Ride.findOne({
  //           _id: rideRequest.rideId,
  //           driverId,
  //           status: "scheduled",
  //         }).session(session);

  //         if (!ride) {
  //           const error = new Error("Existing ride not found.");
  //           error.status = 404;
  //           throw error;
  //         }

  //         // Prevent duplicate booking
  //         const alreadyBooked = await Booking.findOne({
  //           rideId: ride._id,
  //           passengerId: rideRequest.passengerId,
  //           bookingStatus: "confirmed",
  //         }).session(session);

  //         if (alreadyBooked) {
  //           const error = new Error(
  //             "Passenger is already booked on this ride.",
  //           );
  //           error.status = 409;
  //           throw error;
  //         }

  //         // Get existing passengers
  //         const oldBookings = await Booking.find({
  //           rideId: ride._id,
  //           bookingStatus: "confirmed",
  //         })
  //           .select("passengerId")
  //           .session(session);

  //         existingPassengers = [
  //           ...new Set(oldBookings.map((item) => item.passengerId.toString())),
  //         ];

  //         // Update available seats atomically
  //         const updatedRide = await Ride.findOneAndUpdate(
  //           {
  //             _id: ride._id,
  //             availableSeats: {
  //               $gte: rideRequest.seatsRequested,
  //             },
  //           },
  //           {
  //             $inc: {
  //               availableSeats: -rideRequest.seatsRequested,
  //             },
  //           },
  //           {
  //             new: true,
  //             session,
  //           },
  //         );

  //         if (!updatedRide) {
  //           const error = new Error("Not enough seats available.");
  //           error.status = 400;
  //           throw error;
  //         }

  //         acceptedRide = updatedRide;
  //       } else {
  //         // NEW RIDE

  //         if (availability.totalSeats < rideRequest.seatsRequested) {
  //           const error = new Error("Not enough seats available.");
  //           error.status = 400;
  //           throw error;
  //         }

  //         const [newRide] = await Ride.create(
  //           [
  //             {
  //               driverId,
  //               pickupLocation: rideRequest.pickupLocation,
  //               dropLocation: rideRequest.dropLocation,
  //               totalSeats: availability.totalSeats,
  //               availableSeats:
  //                 availability.totalSeats - rideRequest.seatsRequested,
  //               status: "scheduled",
  //               departureTime: rideRequest.departureTime,
  //             },
  //           ],
  //           { session },
  //         );

  //         acceptedRide = newRide;

  //         // Attach ride to request
  //         rideRequest.rideId = newRide._id;
  //       }

  //       // 5. Create booking
  //       const [newBooking] = await Booking.create(
  //         [
  //           {
  //             rideId: acceptedRide._id,
  //             rideRequestId: rideRequest._id,
  //             passengerId: rideRequest.passengerId,
  //             seatsBooked: rideRequest.seatsRequested,
  //             fare: rideRequest.fare,
  //             bookingStatus: "confirmed",
  //             confirmedAt: new Date(),
  //           },
  //         ],
  //         { session },
  //       );

  //       booking = newBooking;

  //       // 6. Update ride request status
  //       rideRequest.status = "accepted";

  //       await rideRequest.save({ session });

  //       acceptedRequest = rideRequest;
  //     });

  //     const io = req.app.get("io");

  //     if (io) {
  //       // Check passenger room
  //       const passengerRoom = `user:${acceptedRequest.passengerId.toString()}`;

  //       console.log("Expected passenger room:", passengerRoom);

  //       console.log(
  //         "Passenger room exists:",
  //         io.sockets.adapter.rooms.has(passengerRoom),
  //       );
  //       const passengerId = acceptedRequest.passengerId.toString();

  //       const notification = {
  //         id: acceptedRequest._id.toString(),
  //         title: "Ride Request Accepted",
  //         message: "The driver accepted your ride request.",
  //         type: "booking_accepted",
  //         rideRequestId: acceptedRequest._id,
  //         rideId: acceptedRide._id,
  //         bookingId: booking._id,
  //         driverId,
  //         passengerId,
  //         createdAt: new Date(),
  //       };

  //       // Your existing notification code
  //       io.to(passengerRoom).emit("rideRequestAccepted", notification);
  //     }

  //     // 8. Success response
  //     return res.status(200).json({
  //       success: true,
  //       message: "Ride request accepted successfully.",
  //       data: {
  //         ride: acceptedRide,
  //         booking,
  //         rideRequest: acceptedRequest,
  //       },
  //     });
  //   } catch (error) {
  //     console.error("Accept ride request error:", error);

  //     return res.status(error.status || 500).json({
  //       success: false,
  //       message: error.message || "Failed to accept ride request.",
  //     });
  //   } finally {
  //     await session.endSession();
  //   }
  // }

  // async rejectRideRequest(req, res) {
  //   try {
  //     const driverId = req.user.id;
  //     const { rideRequestId } = req.params;

  //     // 1. Validate request ID
  //     if (!rideRequestId) {
  //       const error = new Error("Ride request ID is required.");
  //       error.status = 400;
  //       throw error;
  //     }

  //     // 2. Find pending request belonging to this driver
  //     const rideRequest = await RideRequest.findOne({
  //       _id: rideRequestId,
  //       driverId,
  //       status: "pending",
  //     });

  //     if (!rideRequest) {
  //       const error = new Error(
  //         "Pending ride request not found or already processed.",
  //       );
  //       error.status = 404;
  //       throw error;
  //     }

  //     // 3. Update request status
  //     rideRequest.status = "rejected";
  //     await rideRequest.save();

  //     // 4. Socket.IO notification
  //     const io = req.app.get("io");

  //     if (io) {
  //       const notification = {
  //         id: rideRequest._id.toString(),
  //         title: "Ride Request Rejected",
  //         message: "The driver has rejected your ride request.",
  //         rideRequestId: rideRequest._id,
  //         driverId,
  //         passengerId: rideRequest.passengerId,
  //         rideId: rideRequest.rideId || null,
  //         createdAt: new Date(),
  //       };

  //       // Notify requesting passenger
  //       io.to(`user:${rideRequest.passengerId.toString()}`).emit(
  //         "rideRequestRejected",
  //         notification,
  //       );
  //     }

  //     // 5. Success response
  //     return res.status(200).json({
  //       success: true,
  //       message: "Ride request rejected successfully.",
  //       data: {
  //         ride: rideRequest,
  //         rideRequest,
  //       },
  //     });
  //   } catch (error) {
  //     console.error("Reject ride request error:", error);

  //     return res.status(httpStatusCode.SERVER_ERROR).json({
  //       success: false,
  //       message: error.message || "Failed to reject ride request.",
  //     });
  //   }
  // }

  // async getDriverActiveRide(req, res) {
  //   try {
  //     const driverId = req.user.id;
  //     const { bookingId } = req.params;

  //     if (!bookingId) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Booking ID is required.",
  //       });
  //     }

  //     // 1. Find booking
  //     const booking = await Booking.findOne({
  //       _id: bookingId,
  //       bookingStatus: {
  //         $in: ["confirmed", "ongoing"],
  //       },
  //     });

  //     if (!booking) {
  //       return res.status(404).json({
  //         success: false,
  //         message: "Booking not found.",
  //       });
  //     }

  //     // 2. Find ride and verify driver ownership
  //     const ride = await Ride.findOne({
  //       _id: booking.rideId,
  //       driverId,
  //       status: {
  //         $in: ["scheduled", "ongoing"],
  //       },
  //     });

  //     if (!ride) {
  //       return res.status(404).json({
  //         success: false,
  //         message: "Active ride not found for this driver.",
  //       });
  //     }

  //     // 3. Find all confirmed bookings for this ride
  //     const bookings = await Booking.find({
  //       rideId: ride._id,
  //       bookingStatus: {
  //         $in: ["confirmed", "ongoing"],
  //       },
  //     });

  //     // 4. Get passenger IDs
  //     const passengerIds = bookings.map((item) => item.passengerId);

  //     // 5. Fetch passenger details
  //     const passengersData = await User.find({
  //       _id: { $in: passengerIds },
  //     }).select("name email profileImage");

  //     // 6. Fetch all related ride requests
  //     const rideRequestIds = bookings.map((item) => item.rideRequestId);

  //     const rideRequests = await RideRequest.find({
  //       _id: { $in: rideRequestIds },
  //     }).select(
  //       "pickupLocation dropLocation seatsRequested fare departureTime",
  //     );

  //     // 7. Combine booking, passenger and request details
  //     const passengers = bookings.map((item) => {
  //       const passenger = passengersData.find(
  //         (user) => user._id.toString() === item.passengerId.toString(),
  //       );

  //       const rideRequest = rideRequests.find(
  //         (request) => request._id.toString() === item.rideRequestId.toString(),
  //       );

  //       return {
  //         bookingId: item._id,
  //         passenger,
  //         seatsBooked: item.seatsBooked,
  //         fare: item.fare,
  //         bookingStatus: item.bookingStatus,
  //         pickupLocation: rideRequest?.pickupLocation || null,
  //         dropLocation: rideRequest?.dropLocation || null,
  //       };
  //     });

  //     return res.status(200).json({
  //       success: true,
  //       message: "Active ride fetched successfully.",
  //       data: {
  //         ride,
  //         passengers,
  //         totalPassengers: passengers.length,
  //       },
  //     });
  //   } catch (error) {
  //     console.error("Get driver active ride error:", error);

  //     return res.status(500).json({
  //       success: false,
  //       message: error.message || "Failed to fetch active ride.",
  //     });
  //   }
  // }
}

module.exports = new DriverController();
