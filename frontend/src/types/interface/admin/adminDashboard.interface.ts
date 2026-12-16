export interface AdminDashboardStats {
  totalUsers: number;
  verifiedDrivers: number;
  totalRides: number;
  totalComplaints?: number;
}

export interface RideActivity {
  day: string;
  rides: number;
}

export interface AdminDashboardState {
  stats: AdminDashboardStats;
  rideActivity: RideActivity[];
  isLoading: boolean;
  error: string | null;
}