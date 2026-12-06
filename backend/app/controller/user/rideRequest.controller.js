// const mongoose = require("mongoose");

// const RideRequest = require("../../models/RideRequest");
// const JourneyRequest = require("../../models/JourneyRequest");
// const DriverAvailability = require("../../models/DriverAvailability");
// const Ride = require("../../models/Ride");
// const Booking = require("../../models/Booking");

// // Passenger sends request to a nearby driver.
// exports.createRideRequest = async (req, res) => {
//   try {
//     const passengerId = req.user.id;
//     const { driverId } = req.body;

//     if (

//       !mongoose.Types.ObjectId.isValid(driverId)
//     ) {
//       return res.status(400).json({
//         status: false,
//         message: "Valid driver IDs are required.",
//       });
//     }

//     const driver = await DriverAvailability.findOne({
//       driverId,
//       isAvailable: true,
//       lastActiveAt: {
//         $gte: new Date(Date.now() - 2 * 60 * 1000),
//       },
//       totalSeats: { $gte: journey.seatsRequired },
//     });

//     console.log(driver);

//     if (!driver) {
//       return res.status(404).json({
//         status: false,
//         message: "Driver is no longer available or has insufficient seats.",
//       });
//     }

//     const existingRequest = await RideRequest.findOne({
//       journeyRequestId,
//       driverId,
//       status: "pending",
//     });

//     if (existingRequest) {
//       return res.status(409).json({
//         status: false,
//         message: "You have already requested this driver.",
//         data: existingRequest,
//       });
//     }

//     const rideRequest = await RideRequest.create({
//       passengerId,
//       driverId,
//     });

//     return res.status(201).json({
//       status: true,
//       message: "Ride request sent to driver.",
//       data: rideRequest,
//     });
//   } catch (error) {
//     console.error("Create ride request error:", error);

//     return res.status(500).json({
//       status: false,
//       message: "Failed to send ride request.",
//     });
//   }
// };

// // Driver accepts a passenger's request.
// exports.acceptRideRequest = async (req, res) => {
//   const session = await mongoose.startSession();

//   try {
//     const driverId = req.user.id;
//     const { requestId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(requestId)) {
//       return res.status(400).json({
//         status: false,
//         message: "Invalid request ID.",
//       });
//     }

//     let createdRide;
//     let createdBooking;

//     await session.withTransaction(async () => {
//       const rideRequest = await RideRequest.findOne({
//         _id: requestId,
//         driverId,
//         status: "pending",
//       }).session(session);

//       if (!rideRequest) {
//         throw new Error("REQUEST_NOT_FOUND");
//       }

//       const journey = await JourneyRequest.findOne({
//         _id: rideRequest.journeyRequestId,
//         status: "searching",
//       }).session(session);

//       if (!journey) {
//         throw new Error("JOURNEY_NOT_AVAILABLE");
//       }

//       const availability = await DriverAvailability.findOneAndUpdate(
//         {
//           driverId,
//           isAvailable: true,
//           totalSeats: { $gte: journey.seatsRequired },
//           lastActiveAt: {
//             $gte: new Date(Date.now() - 2 * 60 * 1000),
//           },
//         },
//         {
//           $set: { isAvailable: false },
//         },
//         {
//           new: true,
//           session,
//         },
//       );

//       if (!availability) {
//         throw new Error("DRIVER_NOT_AVAILABLE");
//       }

//       const ride = await Ride.create(
//         [
//           {
//             driverId,
//             journeyRequestId: journey._id,

//             pickupLocation: journey.pickupLocation,
//             dropLocation: journey.dropLocation,
//             departureTime: journey.departureTime,

//             vehicleType: availability.vehicleType,
//             vehicleNumber: availability.vehicleNumber,
//             vehicleModel: availability.vehicleModel,

//             totalPassengerSeats: availability.totalSeats,
//             availableSeats: availability.totalSeats - journey.seatsRequired,

//             status: "scheduled",
//           },
//         ],
//         { session },
//       );

//       const booking = await Booking.create(
//         [
//           {
//             rideId: ride[0]._id,
//             passengerId: journey.passengerId,
//             seatsBooked: journey.seatsRequired,
//             bookingStatus: "confirmed",
//             confirmedAt: new Date(),
//           },
//         ],
//         { session },
//       );

//       await RideRequest.updateOne(
//         { _id: rideRequest._id },
//         { $set: { status: "accepted" } },
//         { session },
//       );

//       await JourneyRequest.updateOne(
//         { _id: journey._id },
//         { $set: { status: "matched" } },
//         { session },
//       );

//       // Reject other pending requests for this same journey.
//       await RideRequest.updateMany(
//         {
//           journeyRequestId: journey._id,
//           _id: { $ne: rideRequest._id },
//           status: "pending",
//         },
//         { $set: { status: "rejected" } },
//         { session },
//       );

//       createdRide = ride[0];
//       createdBooking = booking[0];
//     });

//     return res.status(200).json({
//       status: true,
//       message: "Request accepted. Ride and booking created.",
//       data: {
//         ride: createdRide,
//         booking: createdBooking,
//       },
//     });
//   } catch (error) {
//     console.error("Accept ride request error:", error);

//     const errors = {
//       REQUEST_NOT_FOUND: [404, "Pending ride request not found."],
//       JOURNEY_NOT_AVAILABLE: [409, "Journey is no longer available."],
//       DRIVER_NOT_AVAILABLE: [
//         409,
//         "Driver is no longer available or has insufficient seats.",
//       ],
//     };

//     const [statusCode, message] = errors[error.message] || [
//       500,
//       "Failed to accept ride request.",
//     ];

//     return res.status(statusCode).json({
//       status: false,
//       message,
//     });
//   } finally {
//     await session.endSession();
//   }
// };

// // Driver rejects a passenger's request.
// exports.rejectRideRequest = async (req, res) => {
//   try {
//     const { requestId } = req.params;
//     const driverId = req.user.id;

//     const request = await RideRequest.findOneAndUpdate(
//       {
//         _id: requestId,
//         driverId,
//         status: "pending",
//       },
//       {
//         $set: { status: "rejected" },
//       },
//       {
//         new: true,
//       },
//     );

//     if (!request) {
//       return res.status(404).json({
//         status: false,
//         message: "Pending ride request not found.",
//       });
//     }

//     return res.status(200).json({
//       status: true,
//       message: "Ride request rejected.",
//       data: request,
//     });
//   } catch (error) {
//     console.error("Reject ride request error:", error);

//     return res.status(500).json({
//       status: false,
//       message: "Failed to reject ride request.",
//     });
//   }
// };

// exports.cancelBooking = async (req, res) => {
//   const session = await mongoose.startSession();

//   try {
//     const passengerId = req.user.id;
//     const { bookingId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(bookingId)) {
//       return res.status(400).json({
//         status: false,
//         message: "Invalid booking ID.",
//       });
//     }

//     let cancelledBooking;

//     await session.withTransaction(async () => {
//       // Find passenger's confirmed booking
//       const booking = await Booking.findOne({
//         _id: bookingId,
//         passengerId,
//         bookingStatus: "confirmed",
//       }).session(session);

//       if (!booking) {
//         throw new Error("BOOKING_NOT_FOUND");
//       }

//       // Check confirmation time
//       if (!booking.confirmedAt) {
//         throw new Error("CONFIRMATION_TIME_MISSING");
//       }

//       const currentTime = new Date();

//       const cancellationDeadline = new Date(
//         booking.confirmedAt.getTime() + 3 * 60 * 1000,
//       );

//       if (currentTime > cancellationDeadline) {
//         throw new Error("CANCELLATION_TIME_EXPIRED");
//       }

//       // Cancel booking atomically
//       const updatedBooking = await Booking.findOneAndUpdate(
//         {
//           _id: bookingId,
//           passengerId,
//           bookingStatus: "confirmed",
//           confirmedAt: booking.confirmedAt,
//         },
//         {
//           $set: {
//             bookingStatus: "cancelled",
//           },
//         },
//         {
//           new: true,
//           session,
//         },
//       );

//       if (!updatedBooking) {
//         throw new Error("BOOKING_ALREADY_CANCELLED");
//       }

//       // Restore seats to the ride
//       const ride = await Ride.findOneAndUpdate(
//         {
//           _id: booking.rideId,
//           status: "scheduled",
//         },
//         {
//           $inc: {
//             availableSeats: booking.seatsBooked,
//           },
//         },
//         {
//           new: true,
//           session,
//         },
//       );

//       if (!ride) {
//         throw new Error("RIDE_NOT_AVAILABLE");
//       }

//       cancelledBooking = updatedBooking;
//     });

//     return res.status(200).json({
//       status: true,
//       message: "Booking cancelled successfully.",
//       data: cancelledBooking,
//     });
//   } catch (error) {
//     console.error("Cancel booking error:", error);

//     const errors = {
//       BOOKING_NOT_FOUND: [404, "Confirmed booking not found."],
//       CONFIRMATION_TIME_MISSING: [400, "Booking confirmation time is missing."],
//       CANCELLATION_TIME_EXPIRED: [
//         400,
//         "Cancellation is not allowed after 3 minutes of driver confirmation.",
//       ],
//       BOOKING_ALREADY_CANCELLED: [
//         409,
//         "Booking has already been cancelled or updated.",
//       ],
//       RIDE_NOT_AVAILABLE: [
//         409,
//         "Ride is no longer available for cancellation.",
//       ],
//     };

//     const [statusCode, message] = errors[error.message] || [
//       500,
//       "Failed to cancel booking.",
//     ];

//     return res.status(statusCode).json({
//       status: false,
//       message,
//     });
//   } finally {
//     await session.endSession();
//   }
// };

const mongoose = require("mongoose");

const User = require("../../models/user");
const RideRequest = require("../../models/RideRequest");
const DriverAvailability = require("../../models/DriverAvailability");
const Booking = require("../../models/Booking");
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

class rideRequestController {
  async createRideRequest(req, res) {
    try {
      const passengerId = req.user.id;

      const {
        driverId,
        rideId,
        pickupLocation,
        dropLocation,
        seatsRequested,
        departureTime,
      } = req.body;

      // 1. Validate request data
      if (
        !driverId ||
        !pickupLocation?.address ||
        !dropLocation?.address ||
        !Array.isArray(pickupLocation?.coordinates) ||
        !Array.isArray(dropLocation?.coordinates) ||
        pickupLocation.coordinates.length !== 2 ||
        dropLocation.coordinates.length !== 2 ||
        !pickupLocation.coordinates.every(Number.isFinite) ||
        !dropLocation.coordinates.every(Number.isFinite) ||
        !Number.isInteger(seatsRequested) ||
        seatsRequested < 1
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide valid ride details.",
        });
      }

      // 2. Check driver
      const driver = await User.findById(driverId);

      if (!driver || driver.role !== "driver") {
        return res.status(404).json({
          success: false,
          message: "Valid driver not found.",
        });
      }

      // 3. Check driver availability
      const availability = await DriverAvailability.findOne({
        driverId,
        isAvailable: true,
      });

      if (!availability) {
        return res.status(400).json({
          success: false,
          message: "Driver is currently unavailable.",
        });
      }

      if (availability.totalSeats < seatsRequested) {
        return res.status(400).json({
          success: false,
          message: "Not enough passenger seats available.",
        });
      }

      // 4. Validate existing ride, if passenger wants to join one
      let existingPassengers = [];

      if (rideId) {
        const existingRide = await Ride.findOne({
          _id: rideId,
          driverId,
          status: "scheduled",
        });

        if (!existingRide) {
          return res.status(404).json({
            success: false,
            message: "Existing ride not found or unavailable.",
          });
        }

        // Find existing confirmed passengers
        const bookings = await Booking.find({
          rideId,
          bookingStatus: "confirmed",
        }).select("passengerId");

        existingPassengers = [
          ...new Set(bookings.map((booking) => booking.passengerId.toString())),
        ];

        // Prevent an existing passenger from requesting the same ride again
        if (existingPassengers.includes(passengerId.toString())) {
          return res.status(409).json({
            success: false,
            message: "You are already a passenger on this ride.",
          });
        }
      }

      // 5. Prevent duplicate pending requests
      const duplicateRequest = await RideRequest.findOne({
        passengerId,
        driverId,
        rideId: rideId || null,
        status: "pending",
      });

      if (duplicateRequest) {
        return res.status(409).json({
          success: false,
          message: "You already have a pending request for this ride.",
        });
      }

      // 6. Calculate fare on backend
      const distanceInKm = calculateDistance(
        pickupLocation.coordinates,
        dropLocation.coordinates,
      );

      const BASE_FARE = 50;
      const RATE_PER_KM = 10;

      let farePerSeat = Math.ceil(BASE_FARE + distanceInKm * RATE_PER_KM);

      // Existing ride joining discount: 6%
      if (rideId) {
        farePerSeat = Math.ceil(farePerSeat * 0.94);
      }

      const totalFare = farePerSeat * seatsRequested;

      console.log("departureTime variable:", departureTime);
      console.log("req.body:", req.body);
      console.log("Converted date:", new Date(departureTime));

      // 7. Create ride request
      const rideRequest = await RideRequest.create({
        passengerId,
        driverId,
        rideId: rideId || null,
        pickupLocation,
        dropLocation,
        seatsRequested,
        fare: totalFare,
        status: "pending",
        departureTime: new Date(departureTime),
        expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      });

      // 8. Socket.IO notification
      // const io = req.app.get("io");

      // const notification = {
      //   id: rideRequest._id.toString(),
      //   title: rideId ? "New Passenger Request" : "New Ride Request",
      //   message: rideId
      //     ? "A passenger wants to join your existing ride."
      //     : "A passenger has requested a new ride.",
      //   rideRequestId: rideRequest._id.toString(),
      //   passengerId: passengerId.toString(),
      //   driverId: driverId.toString(),
      //   rideId: rideId ? rideId.toString() : null,
      //   fare: totalFare,
      //   seatsRequested,
      //   createdAt: new Date(),
      // };

      // if (io) {
      //   console.log(
      //     "Driver room exists:",
      //     io.sockets.adapter.rooms.has(`user:${driverId}`),
      //   );

      //   console.log(
      //     "Passenger room exists:",
      //     io.sockets.adapter.rooms.has(`user:${passengerId}`),
      //   );

      //   io.to(`user:${driverId}`).emit("rideRequestReceived", notification);
      //   console.log("Driver notification emitted");

      //   io.to(`user:${passengerId}`).emit("rideRequestSent", {
      //     ...notification,
      //     title: "Ride Request Sent",
      //     message:
      //       "Your ride request has been sent. Waiting for driver approval.",
      //   });

      //   console.log("Passenger notification emitted");

      //   if (rideId) {
      //     existingPassengers.forEach((existingPassengerId) => {
      //       io.to(`user:${existingPassengerId}`).emit(
      //         "newPassengerJoinedRequest",
      //         notification,
      //       );
      //     });
      //   }
      // }

      const io = req.app.get("io");

      const notification = {
        id: rideRequest._id.toString(),
        title: rideId ? "New Passenger Request" : "New Ride Request",
        message: rideId
          ? "A passenger wants to join your existing ride."
          : "A passenger has requested a new ride.",
        rideRequestId: rideRequest._id.toString(),
        passengerId: passengerId.toString(),
        driverId: driverId.toString(),
        rideId: rideId ? rideId.toString() : null,
        fare: totalFare,
        seatsRequested,
        createdAt: new Date().toISOString(),
      };

      if (io) {
        // Notify driver
        io.to(`user:${driverId.toString()}`).emit(
          "rideRequestReceived",
          notification,
        );

        console.log("Driver notification emitted");

        // Notify existing passengers only when someone joins an existing ride
        if (rideId && existingPassengers.length > 0) {
          existingPassengers.forEach((existingPassengerId) => {
            io.to(`user:${existingPassengerId.toString()}`).emit(
              "newPassengerJoinedRequest",
              notification,
            );
          });

          console.log("Existing passengers notified");
        }
      }

      return res.status(201).json({
        success: true,
        message: "Ride request sent successfully.",
        data: rideRequest,
      });
    } catch (error) {
      console.error("Create ride request error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to create ride request.",
      });
    }
  }

  // async getDriverRideRequests(req, res) {
  //   try {
  //     const driverId = new mongoose.Types.ObjectId(req.user.id);

  //     const rideRequests = await RideRequest.aggregate([
  //       {
  //         $match: {
  //           driverId,
  //           status: { $in: ["pending", "accepted"] },
  //         },
  //       },
  //       {
  //         $lookup: {
  //           from: "users",
  //           localField: "passengerId",
  //           foreignField: "_id",
  //           as: "passenger",
  //         },
  //       },
  //       {
  //         $unwind: "$passenger",
  //       },
  //       {
  //         $project: {
  //           _id: 1,
  //           driverId: 1,
  //           rideId: 1,
  //           pickupLocation: 1,
  //           dropLocation: 1,
  //           seatsRequested: 1,
  //           fare: 1,
  //           status: 1,
  //           createdAt: 1,

  //           passenger: {
  //             _id: "$passenger._id",
  //             name: "$passenger.name",
  //             email: "$passenger.email",
  //             phone: "$passenger.phone",
  //             image: "$passenger.image",
  //           },
  //         },
  //       },
  //       {
  //         $sort: {
  //           createdAt: -1,
  //         },
  //       },
  //     ]);

  //     const rideRequestsResponse = rideRequests.map((ride) => ({
  //       ...ride,
  //       distance: calculateDistance(
  //         ride.pickupLocation.coordinates,
  //         ride.dropLocation.coordinates,
  //       ),
  //     }));

  //     return res.status(200).json({
  //       success: true,
  //       message: "Driver ride requests fetched successfully.",
  //       count: rideRequestsResponse.length,
  //       data: rideRequestsResponse,
  //     });
  //   } catch (error) {
  //     console.error("Get Driver Ride Requests Error:", error);

  //     return res.status(500).json({
  //       success: false,
  //       message: "Failed to fetch ride requests.",
  //     });
  //   }
  // }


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

  async getMyBookings(req, res) {
    try {
      const passengerId = new mongoose.Types.ObjectId(req.user.id);

      const bookings = await Booking.aggregate([
        {
          $match: { passengerId },
        },

        // Get ride details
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

        // Get ride request details
        {
          $lookup: {
            from: "riderequests",
            localField: "rideRequestId",
            foreignField: "_id",
            as: "rideRequestId",
          },
        },
        {
          $unwind: {
            path: "$rideRequestId",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Get driver details separately
        {
          $lookup: {
            from: "users",
            let: { driverId: "$rideRequestId.driverId" },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $eq: ["$_id", "$$driverId"],
                  },
                },
              },
              {
                $project: {
                  name: 1,
                  email: 1,
                  phone: 1,
                  image: 1,
                  isVerified: 1,
                  vehicleDetails: 1,
                },
              },
            ],
            as: "driver",
          },
        },
        {
          $unwind: {
            path: "$driver",
            preserveNullAndEmptyArrays: true,
          },
        },

        {
          $sort: { createdAt: -1 },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Your bookings fetched successfully.",
        totalBookings: bookings.length,
        data: bookings,
      });
    } catch (error) {
      console.error("Get my bookings error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch your bookings.",
      });
    }
  }

  async cancelBooking(req, res) {
    try {
      const passengerId = req.user.id;
      const { bookingId } = req.body;

      // 1. Validate booking ID
      if (!bookingId) {
        return res.status(400).json({
          success: false,
          message: "Booking ID is required.",
        });
      }

      // 2. Find passenger's confirmed booking
      const booking = await Booking.findOne({
        _id: bookingId,
        passengerId,
        bookingStatus: "confirmed",
      });

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Confirmed booking not found.",
        });
      }

      // 3. Check 3-minute cancellation window
      const currentTime = Date.now();

      const confirmedTime = new Date(booking.confirmedAt).getTime();

      const cancellationDeadline = confirmedTime + 3 * 60 * 1000;

      if (currentTime < confirmedTime || currentTime > cancellationDeadline) {
        return res.status(400).json({
          success: false,
          message: "The 3-minute cancellation period has expired.",
        });
      }

      // 4. Atomically cancel booking
      const cancelledBooking = await Booking.findOneAndUpdate(
        {
          _id: bookingId,
          passengerId,
          bookingStatus: "confirmed",
          confirmedAt: {
            $gte: new Date(currentTime - 3 * 60 * 1000),
            $lte: new Date(currentTime),
          },
        },
        {
          $set: {
            bookingStatus: "cancelled",
            cancelledAt: new Date(),
          },
        },
        { new: true },
      );

      if (!cancelledBooking) {
        return res.status(409).json({
          success: false,
          message:
            "Booking could not be cancelled. Please check its status and cancellation time.",
        });
      }

      // 5. Find ride and driver
      const ride = await Ride.findById(cancelledBooking.rideId);

      // 6. Find remaining confirmed passengers
      const remainingBookings = await Booking.find({
        rideId: cancelledBooking.rideId,
        bookingStatus: "confirmed",
      }).select("passengerId");

      // 7. Socket.IO notifications
      const io = req.app.get("io");

      if (io && ride) {
        const notification = {
          id: cancelledBooking._id.toString(),
          title: "Booking Cancelled",
          message: "A passenger has cancelled their booking.",
          bookingId: cancelledBooking._id,
          rideId: cancelledBooking.rideId,
          passengerId,
          driverId: ride.driverId,
          createdAt: new Date(),
        };

        // Notify driver
        io.to(`user:${ride.driverId}`).emit(
          "rideRequestCancelled",
          notification,
        );

        // Notify remaining passengers
        remainingBookings.forEach((item) => {
          io.to(`user:${item.passengerId}`).emit(
            "rideRequestCancelled",
            notification,
          );
        });
      }

      return res.status(200).json({
        success: true,
        message: "Booking cancelled successfully.",
        data: cancelledBooking,
      });
    } catch (error) {
      console.error("Cancel booking error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to cancel booking.",
      });
    }
  }
}

module.exports = new rideRequestController();
