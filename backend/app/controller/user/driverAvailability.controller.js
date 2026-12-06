const Booking = require("../../models/Booking");
const DriverAvailability = require("../../models/DriverAvailability");
const mongoose = require("mongoose");
const httpStatusCode = require("../../utils/httpStatusCode");

const User = require("../../models/user");
const RideRequest = require("../../models/RideRequest");

const Ride = require("../../models/Ride");

class DriverAvailabilityController {
  async updateAvailability(req, res) {
    try {
      // 1. Validate driver
      if (!req.user?.id || !mongoose.Types.ObjectId.isValid(req.user.id)) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized driver.",
        });
      }

      const driverId = new mongoose.Types.ObjectId(req.user.id);

      const { coordinates, totalSeats, isAvailable } = req.body;

      // 2. Validate availability
      if (typeof isAvailable !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "Valid availability status is required.",
        });
      }

      // 3. Fetch existing availability
      const existingAvailability = await DriverAvailability.findOne({
        driverId,
      });

      // =====================================
      // DRIVER GOING OFFLINE
      // =====================================

      if (!isAvailable) {
        // Check active booking
        const activeBooking = await Booking.findOne({
          driverId,
          status: { $in: ["accepted", "ongoing"] },
        });

        if (activeBooking) {
          return res.status(400).json({
            success: false,
            message: "You cannot go offline during an active ride.",
          });
        }

        if (existingAvailability) {
          await DriverAvailability.deleteOne({ driverId });
        }

        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "You are now offline.",
        });
      }

      // =====================================
      // DRIVER GOING ONLINE
      // =====================================

      // 4. Validate coordinates
      if (
        !Array.isArray(coordinates) ||
        coordinates.length !== 2 ||
        !coordinates.every(
          (value) => typeof value === "number" && Number.isFinite(value),
        ) ||
        coordinates[0] < -180 ||
        coordinates[0] > 180 ||
        coordinates[1] < -90 ||
        coordinates[1] > 90
      ) {
        return res.status(400).json({
          success: false,
          message: "Valid driver coordinates are required.",
        });
      }

      // 5. Validate seats
      const seats = Number(totalSeats);

      if (!Number.isInteger(seats) || seats < 1) {
        return res.status(400).json({
          success: false,
          message: "Valid total seats are required.",
        });
      }

      // 6. Check whether driver has an active booking
      const activeBooking = await Booking.findOne({
        driverId,
        status: { $in: ["accepted", "ongoing"] },
      });

      // 7. Create or update availability
      const availability = await DriverAvailability.findOneAndUpdate(
        { driverId },
        {
          $set: {
            currentLocation: {
              type: "Point",
              coordinates,
            },
            totalSeats: seats,
            isAvailable: !activeBooking,
            status: activeBooking ? "onRide" : "available",
            lastActiveAt: new Date(),
            ...(existingAvailability ? {} : { onlineSince: new Date() }),
          },
        },
        {
          new: true,
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        },
      );

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: activeBooking
          ? "Driver location updated. You have an active ride."
          : "You are now available for ride requests.",
        data: availability,
      });
    } catch (error) {
      console.error("Driver availability error:", error);

      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Failed to update driver availability.",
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

  
async completeDriverRide(req, res) {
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
        { session }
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
        { session }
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

      completedRide = await Ride.findById(rideId)
        .session(session)
        .lean();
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
            message:
              "Your ride is completed. Please complete your payment.",
          }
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

module.exports = new DriverAvailabilityController();
