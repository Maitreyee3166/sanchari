import type { VerifyEmailInputType } from "../../types/interface/verify-email.interface";

export const VerifyEmailInputData: VerifyEmailInputType[] = [
  {
    name: "otp",
    label: "Verification Code",
    type: "text",
    placeholder: "Enter OTP",
  },
];
