import type { ResetPasswordInputType } from "../../types/interface/reset-password.interface";

export const ResetPasswordInputData: ResetPasswordInputType[] = [
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Enter Your Email",
  },
  {
    name: "otp",
    label: "OTP",
    type: "text",
    placeholder: "Enter OTP",
  },
  {
    name: "newPassword",
    label: "New Password",
    type: "password",
    placeholder: "Enter New Password",
  },
  {
    name: "confirmPassword",
    label: "Confirm Password",
    type: "password",
    placeholder: "Confirm New Password",
  },
];
