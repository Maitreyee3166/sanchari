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
  booking: DriverBooking | null;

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
  driverCoordinates: [number, number] | null;

   // Active ride
  activeRide: ActiveRide | null;
  activeRideLoading: boolean;
  activeRideError: string | null;

  // driverCoordinates: [number, number] | null;
roadRoutes: Record<string, [number, number][]>;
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