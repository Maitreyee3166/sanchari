const mongoose = require("mongoose");

const driverAvailabilitySchema = new mongoose.Schema(
  {
    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    currentLocation: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },

    totalSeats: {
      type: Number,
      required: true,
      min: 1,
    },

    isAvailable: {
      type: Boolean,
      default: false,
    },

    lastActiveAt: {
      type: Date,
      default: Date.now,
    },

    onlineSince: {
      type: Date,
      default: Date.now,
    },

    status: {
      type: String,
      enum: ["available", "onRide"],
      default: "available",
    },
  },
  { timestamps: true }
);

driverAvailabilitySchema.index({
  currentLocation: "2dsphere",
});

module.exports = mongoose.model(
  "DriverAvailability",
  driverAvailabilitySchema
);