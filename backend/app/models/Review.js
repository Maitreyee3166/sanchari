const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const reviewSchema = new Schema(
  {
    bookingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
    },

    reviewerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    revieweeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    reviewerRole: {
      type: String,
      enum: ["user", "driver"],
      required: true,
    },

    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },

    comment: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    tags: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

// Prevent duplicate reviews from the same person for one booking
reviewSchema.index(
  { bookingId: 1, reviewerId: 1 },
  { unique: true }
);

const ReviewModel = mongoose.model("Review", reviewSchema);
module.exports = ReviewModel;