export interface Passenger {
  _id: string;
  name: string;
  email: string;
  profileImage?: string;
}

export interface RideBooking {
  bookingId: string;
  confirmedAt?: string;
  fare: number;
  passenger: Passenger | null;
  seatsBooked: number;
  status: "confirmed" | "completed" | "cancelled";
}

export interface DriverRide {
  _id: string;
  pickupLocation?: {
    address?: string;
    name?: string;
    coordinates?: number[];
  };
  dropLocation?: {
    address?: string;
    name?: string;
    coordinates?: number[];
  };
  departureTime?: string;
  status?: string;
  bookings: RideBooking[];
}

export interface driverApplication {
  vehicleModel: string;

vehicleNumber
:  string;
vehicleType
: string;

_id
: 
 string;
}

export interface DriverDashboardState {
  profile: {
    driverApplication: driverApplication | null;
    _id: string;
    name: string;
    email: string;
    profileImage?: string;
    isVerified?: boolean;
  } | null;

  dashboard: {
    totalEarnings: number;
    completedRides: number;
    upcomingRides: number;
    averageRating: number;
    totalReviews: number;
    monthlyEarnings: number;
    previousMonthEarnings: number;
  };

  weeklyEarnings: {
    _id: string;
    earnings: number;
  }[];

  rides: DriverRide[];

  isLoading: boolean;
  error: string | null;
}
