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
  coordinates: [number, number]; // [longitude, latitude]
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

}

export interface SearchLocation {
  address: string;
  coordinates: [number, number];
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
  rideRequests: DriverRideRequest[]
  bookingStatus: string;
  bookingRequests: RideRequest[];
  // bookingRequests: RideRequest;
  isBookingActive: boolean;
  pickupAddress: SearchLocation | null;
  dropAddress: SearchLocation | null;
}


export interface UpdateAvailabilityPayload {
  coordinates?: number[];
  totalSeats?: number;
  isAvailable: boolean;
}