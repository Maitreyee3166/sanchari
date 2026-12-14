
export interface BookingTableRowProps {
  booking: AdminBooking;
}

export type BookingStatus =
  | "confirmed"
  | "pending"
  | "completed"
  | "cancelled";

export type BookingPaymentStatus =
  | "paid"
  | "pending"
  | "refunded";

export interface BookingPerson {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  image?: string;
}

export interface AdminBooking {
  _id: string;
  bookingId: string;
  bookingIdText: string;

  passenger: BookingPerson;
  driver: BookingPerson;

  rideId?: string;

  pickup: string;
  destination: string;
  departureTime?: string;

  fare: number;
  passengers: number;

  paymentMethod: string;
  paymentStatus: BookingPaymentStatus;

  bookingStatus: BookingStatus;
  originalBookingStatus: string;

  paymentId?: string;
  paidAt?: string;

  createdAt: string;
  confirmedAt?: string;
  cancelledAt?: string;
}

export interface AdminBookingStats {
  totalBookings: number;
  confirmedBookings: number;
  pendingBookings: number;
  completedBookings: number;
  cancelledBookings: number;
}

export interface AdminBookingPagination {
  currentPage: number;
  totalPages: number;
  totalBookings: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface AdminBookingResponse {
  success: boolean;
  message: string;
  stats: AdminBookingStats;
  pagination: AdminBookingPagination;
  bookings: AdminBooking[];
}

export interface AdminBookingParams {
  page: number;
  limit: number;
  search: string;
  status: string;
  paymentStatus: string;
}

export interface AdminBookingState {
  bookings: AdminBooking[];

  stats: AdminBookingStats;

  pagination: AdminBookingPagination;

  search: string;
  statusFilter: string;
  paymentFilter: string;

  page: number;
  rowsPerPage: number;

  selectedBookingId: string | null;

  isLoading: boolean;
  error: string | null;
}
