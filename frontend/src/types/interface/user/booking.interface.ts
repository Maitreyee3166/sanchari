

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

// export interface BookingState {
//   isLoading: boolean;
//   isError: string | null;
//   bookingRequests: RideRequest[];
//   isBookingActive: boolean;
// }

export interface Driver {
  _id: string;
  email: string;
  name: string;
  phone: string;
  isVerified: boolean;
  profileImage?: string;
}


export interface Booking {
  _id: string;
  passengerId: string;
  rideId: string;
  rideRequestId: string;

  bookingStatus: "confirmed" | "cancelled" | "completed" | "ongoing";

  driver: Driver | null;

  seatsBooked: number;
  fare: number;

  confirmedAt: string;
  createdAt: string;
  updatedAt: string;

  paymentStatus: "pending" | "paid" | "failed" | "processing";
}

export interface DriverLocation {
  latitude: number;
  longitude: number;
}

export interface BookingState {
  bookingRequests: RideRequest[];
  myBookings: Booking[];
  selectedBooking: Booking | null;
  isLoading: boolean;
  isError: boolean;
  driverLocation: DriverLocation | null;
  activeBooking: Booking | null;
  errorMessage: string;
}

// interface BookingState {
//   bookingRequests: RideRequest[];
//   myBookings: Booking[];
//   isLoading: boolean;
//   isError: boolean;
// }

// const initialState: BookingState = {
//   bookingRequests: [],
//   myBookings: [],
//   isLoading: false,
//   isError: false,
// };
