const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const driverAvailabilitySchema = new Schema(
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


const DriverAvailabilityModel = mongoose.model(
  "DriverAvailability",
  driverAvailabilitySchema
);
module.exports = DriverAvailabilityModel;