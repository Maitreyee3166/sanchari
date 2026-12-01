const Booking = require("../../models/Booking");
const DriverAvailability = require("../../models/DriverAvailability");
const mongoose = require("mongoose");
const httpStatusCode = require("../../utils/httpStatusCode");

class DriverAvailabilityController {
  
async updateAvailability(req, res) {
  try {
    // 1. Validate driver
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

    // 2. Validate availability
    if (typeof isAvailable !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Valid availability status is required.",
      });
    }

    // 3. Fetch existing availability
    const existingAvailability =
      await DriverAvailability.findOne({ driverId });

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
        (value) =>
          typeof value === "number" &&
          Number.isFinite(value)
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
          ...(existingAvailability
            ? {}
            : { onlineSince: new Date() }),
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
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

}

module.exports = new DriverAvailabilityController();
