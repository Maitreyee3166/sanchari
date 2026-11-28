// import type { AuthMode } from "../type/auth.type";
// import type { LoginPayload } from "./login.interface";
// import type { SignupPayload } from "./signup.interface";
// import type { VerifyEmailPayload } from "./verify-email.interface";
// import type { ForgotPasswordPayload } from "./forgot-password.interface";
// import type { ResetPasswordPayload } from "./reset-password.interface";

export interface AuthState {
  authDialog: boolean;
  driverDialog: boolean;
  authMode: string;
  isLoading: boolean;
  isError: string | null;
  showPassword: boolean;
  verifyEmail: string | undefined;
  isAuthenticate: boolean;
  role: string | null;
  user: any | null;
  isProfileMenuOpen: boolean;
  imageUrl: string | null;
  licenseImageUrl: string | null;
  vehicleImageUrl: string | null;
}

// export interface AuthContextType {
//   authState: AuthState;
//   handleOpenAuthDialog: () => void;
//   handleCloseAuthDialog: () => void;
//   handleAuthModeChange: (mode: AuthMode) => void;
//   handleRegister: (
//     data: SignupPayload,
//   ) => Promise<{ success: boolean; message: string; data: any }>;
//   handleVerifyEmail: (data: VerifyEmailPayload) => Promise<any>;
//   handleResendOtp: (data: string | undefined) => Promise<any>;
//   handleLogin: (data: LoginPayload) => Promise<any>;
//   handleForgotPassword: (data: ForgotPasswordPayload) => Promise<any>;
//   handleResetPassword: (data: ResetPasswordPayload) => Promise<any>;
//   handleLogout: () => Promise<any>;
// }

export interface FormField {
  name: string;
  label: string;
  type: string;
}
