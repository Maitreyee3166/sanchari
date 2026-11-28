import type { DriverApplicationInputType } from "../../types/interface/driverInput.interface";

export const driverApplicationInputs: DriverApplicationInputType[] = [
  {
    name: "licenseNumber",
    label: "License Number",
    type: "text",
    placeholder: "Enter your license number",
  },
  {
    name: "vehicleType",
    label: "Vehicle Type",
    type: "text",
    placeholder: "Select vehicle type",
  },
  {
    name: "vehicleNumber",
    label: "Vehicle Number",
    type: "text",
    placeholder: "Enter vehicle number",
  },
  {
    name: "vehicleModel",
    label: "Vehicle Model",
    type: "text",
    placeholder: "Enter vehicle model",
  },
  {
    name: "licenseImage",
    label: "Driving License Image",
    type: "file",
    placeholder: "Upload license image",
  },
  {
    name: "vehicleImage",
    label: "Vehicle Image",
    type: "file",
    placeholder: "Upload vehicle image",
  },
];