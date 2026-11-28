import * as yup from "yup";

export const verifyEmailSchema = yup.object({
  otp: yup.string().required("OTP is required"),
});
