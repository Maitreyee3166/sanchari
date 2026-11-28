export interface DriverState {
  isLoading: boolean;
  isError: string | null;
  dialog: {
    driverAvailableDialog: boolean;
    isLoading: boolean;
    isError: string | null;
  };
  isOnline: boolean;
  totalSeats: number;
}


export interface UpdateAvailabilityPayload {
  coordinates?: number[];
  totalSeats?: number;
  isAvailable: boolean;
}