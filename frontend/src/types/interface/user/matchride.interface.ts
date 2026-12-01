export interface BookedPassenger {
  _id: string;
  passengerId: string;
  seatsBooked: number;
  fare: number;
  bookingStatus:
    | "confirmed"
    | "pending"
    | "rejected"
    | "cancelled"
    | "completed";
  confirmedAt: string | null;

  passenger: {
    _id: string;
    name: string;
    email: string;
    phone: string;
    image: string;
    role?: string;
  };
}

export interface RideLocation {
  address: string;
  coordinates: [number, number];
  type: "Point";
}

export interface Driver {
  _id: string;
  name: string;
  email: string;
  phone: string;
  image: string;
  role: "driver";
  isVerified: boolean;
}

export interface DriverApplicationInfo {
  vehicleType: "bike" | "scooter" | "car";
  vehicleNumber: string;
  vehicleModel: string;
}

export interface MatchingRide {
  _id: string;
  driverId: string;

  driver: Driver;

  pickupLocation: RideLocation;
  dropLocation: RideLocation;

  departureTime: string;
  availableSeats: number;
  bookedSeats: number;
  confirmedBookings: number;
  bookedUsers: BookedPassenger[];
  driverApplication: DriverApplicationInfo;

  status: "scheduled" | "ongoing" | "completed" | "cancelled";

  pickupDistance: number;
  dropDistance: number;
  overlapPercentage: number;
  isMatch: boolean;
}
