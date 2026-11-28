const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const driverApplicationSchema = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    licenseNumber: {
      type: String,
      required: true,
      unique: true,
    },

    licenseImage: {
      type: String,
      required: true,
    },

    licenseImagecloudinaryId: {
      type: String,
      default: "",
    },

    vehicleType: {
      type: String,
      enum: ["bike", "scooter", "car"],
      required: true,
    },

    vehicleNumber: {
      type: String,
      required: true,
    },

    vehicleModel: {
      type: String,
      required: true,
    },

    vehicleImage: {
      type: String,
      required: true,
    },

    vehicleModelcloudinaryId: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    rejectionReason: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);


const DriverModel = mongoose.model(
  "DriverApplication",
  driverApplicationSchema
);
module.exports = DriverModel;