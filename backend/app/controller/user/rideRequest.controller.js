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

const User = require("../../models/User");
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
}

module.exports = new rideRequestController();
