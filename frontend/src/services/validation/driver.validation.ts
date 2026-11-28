import * as yup from "yup";

// export const driverApplicationSchema = yup.object({
//   licenseNumber: yup
//     .string()
//     .required("License number is required")
//     .min(5, "License number must be at least 5 characters")
//     .max(20, "License number cannot exceed 20 characters"),

//   vehicleType: yup
//     .string()
//     .oneOf(["bike", "scooter", "car"], "Please select a valid vehicle type")
//     .required("Vehicle type is required"),

//   vehicleNumber: yup
//     .string()
//     .required("Vehicle number is required")
//     .matches(
//       /^[A-Z]{2}[0-9]{1,2}[A-Z]{1,3}[0-9]{4}$/,
//       "Enter a valid vehicle registration number"
//     ),

//   vehicleModel: yup
//     .string()
//     .required("Vehicle model is required")
//     .min(2, "Vehicle model must be at least 2 characters")
//     .max(50, "Vehicle model cannot exceed 50 characters"),

//   licenseImage: yup
//     .mixed<File>()
//     .required("Driving license image is required"),

//   vehicleImage: yup
//     .mixed<File>()
//     .required("Vehicle image is required"),
// });

export const driverApplicationSchema = yup.object({
  licenseNumber: yup.string().required("License number is required"),

  vehicleType: yup
    .mixed<"bike" | "scooter" | "car">()
    .oneOf(["bike", "scooter", "car"])
    .required("Vehicle type is required"),

  vehicleNumber: yup.string().required("Vehicle number is required"),

  vehicleModel: yup.string().required("Vehicle model is required"),

  licenseImage: yup.mixed<File>().required("License image is required"),

  vehicleImage: yup.mixed<File>().required("Vehicle image is required"),
});

export type CategoryPayloadType = yup.InferType<typeof driverApplicationSchema>;
