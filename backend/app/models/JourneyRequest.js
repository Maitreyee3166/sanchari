
const mongoose = require("mongoose");

const journeyRequestSchema = new mongoose.Schema(
  {
    passengerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    pickupLocation: {
      address: { type: String, required: true },
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },

    dropLocation: {
      address: { type: String, required: true },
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

    departureTime: {
      type: Date,
      required: true,
    },

    seatsRequired: {
      type: Number,
      required: true,
      min: 1,
      default: 1,
    },

    vehicleType: {
      type: String,
      enum: ["bike", "car", "taxi", "any"],
      default: "any",
    },

    status: {
      type: String,
      enum: ["searching", "matched", "completed", "cancelled"],
      default: "searching",
    },
  },
  { timestamps: true }
);

journeyRequestSchema.index({
  pickupLocation: "2dsphere",
});

module.exports = mongoose.model(
  "JourneyRequest",
  journeyRequestSchema
);
