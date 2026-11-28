export interface ResetPasswordPayload {
  email: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ResetPasswordInputType {
  name: keyof ResetPasswordPayload;
  label: string;
  type: string;
  placeholder: string;
}
