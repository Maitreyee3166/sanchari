
// export interface AdminDashboardStats {
//   totalUsers: number;
//   verifiedDrivers: number;
//   totalRides: number;
//   totalComplaints: number;
// }

// export interface AdminDashboardResponse {
//   success: boolean;
//   message: string;
//   stats: AdminDashboardStats;
// }

// export interface AdminDashboardState {
//   stats: AdminDashboardStats;
//   isLoading: boolean;
//   error: string | null;
// }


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