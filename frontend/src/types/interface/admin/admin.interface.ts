import type { ApiResponse, Pagination } from "../global.interface";
import type { Driver, DriverApplication, User } from "../user/user.interface";

export interface AdminState {
  isLoading: boolean;
  isError: string | null;
  adminUsers: User[];
  adminDrivers: Driver[];
  dialog: {
    userDialog: boolean;
    isLoading: boolean;
    isError: string | null;
  };
  pagination: {
    totalUsers: number;
    totalPages: number;
    page: number;
    limit: number;
  };
  isApplicationDialogOpen: boolean;
  selectedDriver: Driver | null;
  rejectionReason: string;
}



