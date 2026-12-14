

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



export interface Location {
  address: string;
  type: "Point";
  coordinates: [number, number]; // [longitude, latitude]
}

export interface DriverDetails {
  _id: string;
  name: string;
  email: string;
  phone: string;
  image: string;
  isVerified: boolean;
}

export interface RideDetails {
  _id: string;
  driverId: string;
  pickupLocation: Location;
  dropLocation: Location;
  departureTime: string;
  totalSeats: number;
  availableSeats: number;
  status: "scheduled" | "in-progress" | "completed" | "cancelled";
  driverCompletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RideRequestDetails {
  _id: string;
  passengerId: string;
  driverId: string;
  rideId: string;
  pickupLocation: Location;
  dropLocation: Location;
  departureTime: string;
  seatsRequested: number;
  fare: number;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentDetails {
  _id?: string;
  paymentStatus: "pending" | "processing" | "paid" | "failed";
  paymentMethod?: string | null;
  paidAt?: string | null;
}

export interface CurrentBooking {
  _id: string;
  passengerId: string;
  rideId: RideDetails;
  rideRequestId: RideRequestDetails;
  driver: DriverDetails | null;
  seatsBooked: number;
  fare: number;
  bookingStatus: "confirmed" | "completed" | "cancelled";
  paymentStatus: "pending" | "processing" | "paid" | "failed";
  paymentMethod: string | null;
  paidAt: string | null;
  confirmedAt: string | null;
  cancelledAt: string | null;
  tripCompletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// export interface CurrentBookingResponse {
  
//   data: CurrentBooking | null;
// }


export interface BookingState {
  bookingRequests: RideRequest[];
  myBookings: Booking[];
  currentBooking: CurrentBooking | null;
  selectedBooking: Booking | null;
  isLoading: boolean;
  isError: boolean;
  driverLocation: DriverLocation | null;
  activeBooking: Booking | null;
  errorMessage: string;

  routeCoordinates: [number, number][];
isRouteLoading: boolean;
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
