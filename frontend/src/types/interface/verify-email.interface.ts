export interface VerifyEmailPayload {
  // email: string | undefined;
  otp: string;
}

export interface VerifyEmailInputType {
  name: keyof VerifyEmailPayload;
  label: string;
  type: string;
  placeholder: string;
}
