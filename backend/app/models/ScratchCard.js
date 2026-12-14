
const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const scratchCardSchema = new Schema(
  {
    passengerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    bookingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
      unique: true,
    },

    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
      required: true,
    },

    paidAmount: {
      type: Number,
      required: true,
    },

    rewardCoins: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: ["available", "claimed"],
      default: "available",
    },

    scratchedAt: {
      type: Date,
      default: null,
    },

    claimedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);


const ScratchCardMode = mongoose.model("ScratchCard", scratchCardSchema);
module.exports = ScratchCardMode;