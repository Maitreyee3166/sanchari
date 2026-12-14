const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const rideRequestSchema = new Schema(
  {
    passengerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Present when joining an existing booked ride
    rideId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ride",
      default: null,
    },

    pickupLocation: {
      address: {
        type: String,
        required: true,
      },
      type: {
        type: String,
        default: "Point",
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },

    dropLocation: {
      address: {
        type: String,
        required: true,
      },
      type: {
        type: String,
        default: "Point",
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },

    departureTime: {
      type: Date,
      required: true,
    },
    seatsRequested: {
      type: Number,
      required: true,
      min: 1,
    },

    fare: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "cancelled", "completed"],
      default: "pending",
    },

    expiresAt: {
  type: Date,
  required: true,
},

  },
  { timestamps: true },
);

rideRequestSchema.index({ pickupLocation: "2dsphere" });


const RideRequestModel = mongoose.model("rideRequest", rideRequestSchema);
module.exports = RideRequestModel;