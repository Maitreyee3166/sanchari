
// export interface RideSearchPayload {
//   pickupCoordinates: [number, number];
//   dropCoordinates: [number, number];
//   pickupAddress: string;
//   dropAddress: string;
//   departureTime: string;
//   startTime: string;
//   endTime: string;
//   vehicleType: "any" | "bike" | "scooter" | "car";
//   seatsRequired: number;
// }

export interface RideSearchPayload {
  pickupCoordinates: [number, number];
  dropCoordinates: [number, number];
  passengerCoordinates: [number, number];

  pickupAddress: string;
  dropAddress: string;

  departureTime: string;
  startTime?: string;
  endTime?: string;

  vehicleType?: string;
  seatsRequired: number;
}

export interface GeoLocation {
  type: "Point";
  coordinates: [number, number];
}

export interface RideUser {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  profileImage?: string;
}

export interface RideLocation {
  address: string;
  coordinates: [number, number];
  type?: "Point";
}

// export interface MatchingRide {
//   _id: string;
//   driverId: RideUser;
//   journeyRequestId?: string;
//   pickupLocation: RideLocation;
//   dropLocation: RideLocation;
//   departureTime: string;
//   estimatedDurationMinutes?: number;
//   vehicleType: string;
//   vehicleNumber?: string;
//   vehicleModel?: string;
//   totalPassengerSeats: number;
//   availableSeats: number;
//   pricePerSeat: number;
//   status: "scheduled" | "ongoing" | "completed" | "cancelled";
// }

export interface DriverLocation {
  type: "Point";
  coordinates: [number, number];
}

// export interface NearbyDriverInfo {
//   _id: string;
//   name: string;
//   email: string;
//   phone: string;
//   image: string;
//   cloudinaryId: string;
//   role: "driver" | "user" | "admin";
//   isActive: boolean;
//   isDelete: boolean;
//   isVerified: boolean;
//   createdAt: string;
//   updatedAt: string;
// }

export interface NearbyDriverInfo {
  _id: string;
  name: string;
  image?: string;
  phone?: string;
  isVerified: boolean;
}

export interface DriverApplicationInfo {
  _id: string;
  userId: string;
  licenseNumber: string;
  licenseImage: string;
  licenseImagecloudinaryId: string;
  vehicleType: "bike" | "scooter" | "car";
  vehicleNumber: string;
  vehicleModel: string;
  vehicleImage: string;
  vehicleModelcloudinaryId: string;
  status: "pending" | "approved" | "rejected";
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
}

// export interface MatchingRideDriver {
//   _id: string;
//   name: string;
//   email?: string;
//   phone?: string;
//   image?: string;
//   role: "driver" | "user" | "admin";
//   isVerified: boolean;
// }

export interface MatchingRideDriver {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  image?: string;
  role: "driver" | "user" | "admin";
  isVerified: boolean;
}

export interface NearbyDriver {
  _id: string;
  driverId: string;
  currentLocation: DriverLocation;
  distance: number;
  totalSeats: number;
  isAvailable: boolean;
  lastActiveAt: string;
  createdAt: string;
  updatedAt: string;
  driver: NearbyDriverInfo;
  driverApplication: DriverApplicationInfo;
}

export interface RouteMate {
  _id: string;
  passengerId: RideUser;
  pickupLocation: RideLocation;
  dropLocation: RideLocation;
  departureTime: string;
  vehicleType?: string;
  seatsRequired: number;
  status: string;
}

export interface RideSearchCriteria {
  pickupCoordinates: [number, number] | null;
  dropCoordinates: [number, number];
  departureTime: string;
  startTime: string;
  endTime: string;
  vehicleType: string;
  seatsRequired: number;
}

export interface RideSearchResponse {
  status: boolean;
  message: string;
  data: {
    matchingRides: MatchingRide[];
    nearbyDrivers: NearbyDriver[];
  };
  counts: {
    matchingRides: number;
    nearbyDrivers: number;
    // routeMates: number;
    total: number;
  };
  searchCriteria: RideSearchCriteria;
}

export interface MatchingRide {
  _id: string;
  driverId: string;
  driver: MatchingRideDriver;
  driverCurrentLocation?: DriverLocation | null;

  journeyRequestId?: string;

  pickupLocation: RideLocation;
  dropLocation: RideLocation;

  // Add this property
  routePath?: {
    type: "LineString";
    coordinates: [number, number][];
  };

  departureTime: string;
  estimatedDurationMinutes?: number;

  vehicleType: string;
  vehicleNumber?: string;
  vehicleModel?: string;

  totalPassengerSeats: number;
  availableSeats: number;
  pricePerSeat: number;

  status: "scheduled" | "ongoing" | "completed" | "cancelled";
}

export interface RideRequestStatus {
  requestId: string;
  driverId: string;
  rideId: string | null;
  status: "pending" | "accepted" | "rejected" | "cancelled";
}

export interface RideState {
  searchPayload: RideSearchPayload & {
    pickupAddress: string;
    dropAddress: string;
    totalFare: number;
    totalDiscountedFare?: number;
  };

  driverDetailsDialog: {
    open: boolean;
    selectedDriver: any | null;
  };

  rideDialog: {
    open: boolean;
    selectedRide: any | null;
    rideType: any | null;
    seatsRequested: number;
    isSubmitting: boolean;
    bookingError: null;
  };

  searchResults: RideSearchResponse["data"];
  counts: RideSearchResponse["counts"] | null;
  searchCriteria: RideSearchCriteria | null;
  isLoading: boolean;
  isError: string | null;
  rideRequestStatuses: RideRequestStatus[];
  
}

export interface RideRequest {
  _id: string;
  passengerId: string;
  driverId: string;
  rideId: string | null;
  pickupLocation: RideLocation;
  dropLocation: RideLocation;
  departureTime: string;
  seatsRequested: number;
  fare: number;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt: string;
  updatedAt: string;
  
}
