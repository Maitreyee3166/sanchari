
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const couponSchema = new Schema(
  {
    passengerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    scratchCardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ScratchCard",
      default: null,
    },

    couponCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    coinsToRedeem: {
      type: Number,
      required: true,
      min: 1,
    },

    discountAmount: {
      type: Number,
      required: true,
      min: 1,
    },

    status: {
      type: String,
      enum: ["available", "used", "expired"],
      default: "available",
      index: true,
    },

    usedBookingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      default: null,
    },

    usedAt: {
      type: Date,
      default: null,
    },

    expiresAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Only one available coupon per passenger
couponSchema.index(
  { passengerId: 1 },
  {
    unique: true,
    partialFilterExpression: { status: "available" },
  }
);

const CouponModel = mongoose.model("Coupon", couponSchema);
module.exports = CouponModel;