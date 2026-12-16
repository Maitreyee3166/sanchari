import type { RideRequest } from "../user/booking.interface";

export interface RideRequestPassenger {
  _id: string;
  name: string;
  email: string;
  phone: string;
  image: string;
}

export interface RideRequestLocation {
  address: string;
  coordinates: [number, number]; 
  type: "Point";
}

export interface DriverRideRequest {
  _id: string;
  driverId: string;
  passenger: RideRequestPassenger;
  pickupLocation: RideRequestLocation;
  dropLocation: RideRequestLocation;
  rideId: string | null;
  seatsRequested: number;
  fare: number;
  distance: number;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt: string;
  booking: DriverBooking | null;
  
  
}

export interface passenger {
      _id: string;
      name: string;
      email: string;
      phone: string;
      image: string;
    }

export interface booking {
      _id:string;
      rideId: string;
      rideRequestId: string;
      passengerId: string;
      seatsBooked: number;
      fare: number;
      bookingStatus: string;
      confirmedAt: string;
      paymentStatus: string;
    }

export interface rideRequestsResponse {
    _id: string;
    driverId: string;
    rideId: string;
    pickupLocation: RideRequestLocation;
    dropLocation:RideRequestLocation;
    seatsRequested: number;
    fare: number;
    status: string;
    createdAt: string;
    passenger:  passenger | null,
    booking: booking | null
  }

export interface DriverBooking {
  _id: string;
  rideId: string;
  rideRequestId: string;
  passengerId: string;
  seatsBooked: number;
  fare: number;
  bookingStatus: "confirmed" | "cancelled" | "completed";
  confirmedAt: string;
}

export interface SearchLocation {
  address: string;
  coordinates: [number, number];
}

export type DriverRideCategory =
  | "all"
  | "upcoming"
  | "ongoing"
  | "completed"
  | "rejected"
  | "cancelled";

export interface DriverMyRidePassenger {
  _id: string;
  name: string;
  email: string;
  phone: string;
  image: string;
}

export interface DriverMyRideDetails {
  _id: string;
  driverId: string;
  pickupLocation: RideRequestLocation;
  dropLocation: RideRequestLocation;
  departureTime: string;
  totalSeats: number;
  availableSeats: number;
  status: "scheduled" | "ongoing" | "completed" | "cancelled";
  driverCompletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DriverMyRideRequest {
  _id: string;
  passengerId: string;
  driverId: string;
  rideId: string;
  pickupLocation: RideRequestLocation;
  dropLocation: RideRequestLocation;
  departureTime: string;
  seatsRequested: number;
  fare: number;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface DriverMyRide {
  _id: string;
  passengerId: string;
  passenger: DriverMyRidePassenger | null;
  rideId: DriverMyRideDetails | null;
  rideRequestId: DriverMyRideRequest;
  seatsBooked: number;
  fare: number;
  bookingStatus: "confirmed" | "cancelled" | "completed";
  rideCategory: "upcoming" | "ongoing" | "completed" | "cancelled" | "unknown";
  payment?: {
    _id?: string;
    paymentStatus?: "pending" | "processing" | "paid" | "failed";
    paymentMethod?: string | null;
    amount?: number;
    paidAt?: string | null;
  } | null;
  confirmedAt: string | null;
  cancelledAt: string | null;
  tripCompletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  pickupLocation: RideRequestLocation;
  dropLocation: RideRequestLocation;
  departureTime: string;
  seatsRequested: number;
}

export interface DriverMyRideCounts {
  all: number;
  upcoming: number;
  ongoing: number;
  completed: number;
  cancelled: number;
}

export interface DriverMyRidePagination {
  currentPage: number;
  limit: number;
  totalRides: number;
  totalPages: number;
}

export interface DriverMyRidesResponse {
  success: boolean;
  message: string;
  counts: DriverMyRideCounts;
  pagination: DriverMyRidePagination;
  data: DriverMyRide[];
}

export interface GetDriverMyRidesPayload {
  status?: DriverRideCategory;
  search?: string;
  page?: number;
  limit?: number;
}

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
  rideRequests: DriverRideRequest[];
  bookingStatus: string;
  bookingRequests: RideRequest[];
  isBookingActive: boolean;
  pickupAddress: SearchLocation | null;
  dropAddress: SearchLocation | null;
  driverCoordinates: [number, number] | null;

  activeRide: ActiveRide | null;
  activeRideLoading: boolean;
  activeRideError: string | null;

  roadRoutes: Record<string, [number, number][]>;

  allRides: DriverMyRide[];
  allRideCounts: DriverMyRideCounts;
  pagination: DriverMyRidePagination;
  selectedRideStatus: DriverRideCategory;
  allRidesLoading: boolean;
  allRidesError: string | null;

  allRideSearch: string;
  selectedAllRide: DriverMyRide | null;
  rideRequestsResponse: rideRequestsResponse | null;
}

export interface UpdateAvailabilityPayload {
  coordinates?: number[];
  totalSeats?: number;
  isAvailable: boolean;
}

export interface ActiveRide {
  _id: string;
  driverId: string;
  status: "scheduled" | "ongoing" | "completed" | "cancelled";
  pickupLocation: RideRequestLocation;
  dropLocation: RideRequestLocation;
  passengers: {
    bookingId: string;
    passenger: RideRequestPassenger;
    pickupLocation: RideRequestLocation;
    dropLocation: RideRequestLocation;
    seatsBooked: number;
    fare: number;
  }[];
}
