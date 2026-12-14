
const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const rideSchema = new Schema(
  {
    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    pickupLocation: {
      address: { type: String, required: true },
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], required: true },
    },

    dropLocation: {
      address: { type: String, required: true },
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], required: true },
    },

    departureTime: {
      type: Date,
      required: true,
    },

    totalSeats: {
      type: Number,
      required: true,
      min: 1,
    },

    availableSeats: {
      type: Number,
      required: true,
      min: 0,
    },

    driverCompletedAt: {
  type: Date,
  default: null,
},
    status: {
      type: String,
      enum: ["scheduled", "ongoing", "completed", "cancelled"],
      default: "scheduled",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// GeoJSON indexes
rideSchema.index({ pickupLocation: "2dsphere" });
rideSchema.index({ dropLocation: "2dsphere" });


const RideModel = mongoose.model("Ride", rideSchema);
module.exports = RideModel;