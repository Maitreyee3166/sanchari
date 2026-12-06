
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    // --------------------------------
    // RELATIONSHIPS
    // --------------------------------

    rideId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ride",
      required: true,
    },

    rideRequestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RideRequest",
      required: true,
    },

    passengerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // --------------------------------
    // BOOKING DETAILS
    // --------------------------------

    seatsBooked: {
      type: Number,
      required: true,
      min: 1,
    },

    fare: {
      type: Number,
      required: true,
      min: 0,
    },

    // --------------------------------
    // BOOKING STATUS
    // --------------------------------

    bookingStatus: {
      type: String,
      enum: [
        "confirmed",
        "cancelled",
        "completed",
      ],
      default: "confirmed",
    },

    confirmedAt: {
      type: Date,
      default: Date.now,
    },

    cancelledAt: {
      type: Date,
      default: null,
    },

    // --------------------------------
    // RIDE COMPLETION
    // --------------------------------

    tripCompletedAt: {
      type: Date,
      default: null,
    },

    // --------------------------------
    // PAYMENT DETAILS
    // --------------------------------

    paymentMethod: {
      type: String,
      enum: ["online", "cash"],
      default: null,
    },

    paymentStatus: {
      type: String,
      enum: [
        "pending",
        "processing",
        "paid",
        "failed",
        "refunded",
      ],
      default: "pending",
    },

    paidAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);
