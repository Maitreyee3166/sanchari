
export type AdminRideStatus =
  | "completed"
  | "ongoing"
  | "pending"
  | "cancelled";

export interface AdminRidePerson {
  _id: string;
  name: string;
  email?: string;
  image?: string;
}

export interface AdminRide {
  _id: string;
  bookingId: string;
  rideId?: string;

  passenger: AdminRidePerson;
  driver: AdminRidePerson;

  pickup: string;
  destination: string;

  departureTime?: string;
  fare: number;

  bookingStatus: string;
  status: AdminRideStatus;

  seatsBooked?: number;
  createdAt: string;
  confirmedAt?: string;
  cancelledAt?: string;
}

export interface AdminRideStats {
  totalRides: number;
  completedRides: number;
  ongoingRides: number;
  pendingRides: number;
  cancelledRides: number;
  totalRevenue: number;
}

export interface AdminRidePagination {
  currentPage: number;
  totalPages: number;
  totalRides: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface AdminRideResponse {
  success: boolean;
  message: string;
  stats: AdminRideStats;
  pagination: AdminRidePagination;
  rides: AdminRide[];
}

export interface AdminRideParams {
  page: number;
  limit: number;
  search: string;
  status: string;
}

export interface AdminRideState {
  rides: AdminRide[];
  stats: AdminRideStats;

  pagination: AdminRidePagination;

  search: string;
  statusFilter: string;

  page: number;
  rowsPerPage: number;

  selectedRideId: string | null;

  isLoading: boolean;
  error: string | null;
}
