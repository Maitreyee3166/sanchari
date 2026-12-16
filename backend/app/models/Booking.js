
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const bookingSchema = new Schema(
  {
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

    seatsBooked: {
      type: Number,
      required: true,
      min: 1,
    },

    // Original fare when booking is first created
    originalFare: {
      type: Number,
      required: true,
      min: 0,
    },

    // Current fare (can decrease after another passenger joins)
    fare: {
      type: Number,
      required: true,
      min: 0,
    },

    fareUpdatedAt: {
      type: Date,
      default: null,
    },

    discountCount: {
  type: Number,
  default: 0,
  min: 0,
  max: 2,
},

    bookingStatus: {
      type: String,
      enum: ["confirmed", "cancelled", "completed"],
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

    tripCompletedAt: {
      type: Date,
      default: null,
    },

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

const BookingModel = mongoose.model("Booking", bookingSchema);

module.exports = BookingModel;
