export interface BookingRequestPayload {
  driverId: string;
  rideId?: string | null;
  pickupLocation: {
    address: string;
    type: "Point";
    coordinates: [number, number];
  };
  dropLocation: {
    address: string;
    type: string;
    coordinates: [number, number];
  };
  seatsRequested: number;
  fare: number;
  departureTime: string;

}


export interface RideRequest {
  _id: string;
  passengerId: string;
  driverId: string;
  rideId: string | null;

  pickupLocation: {
    address: string;
    type: "Point";
    coordinates: [number, number];
  };

  dropLocation: {
    address: string;
    type: "Point";
    coordinates: [number, number];
  };

  departureTime?: string;
  seatsRequested: number;
  fare: number;

  status: "pending" | "accepted" | "rejected" | "cancelled";

  createdAt: string;
  updatedAt: string;

  driver?: {
    _id: string;
    name: string;
    email: string;
    phone: string;
    image: string;
    isVerified: boolean;
    rating?: number;
    vehicleType?: "bike" | "scooter" | "car";
    vehicleModel?: string;
    vehicleNumber?: string;
  };
}

export interface BookingState {
  isLoading: boolean;
  isError: string | null;
  bookingRequests: RideRequest[];
  isBookingActive: boolean;
}