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

export interface FormField {
  name: string;
  label: string;
  type: string;
}
