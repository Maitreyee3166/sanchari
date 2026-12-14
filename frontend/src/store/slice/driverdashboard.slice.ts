
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getDriverDashboardfns } from "../../api/api-function/driver.function";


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

export interface DriverDashboardState {
  profile: {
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


const initialState: DriverDashboardState = {
  profile: null,

  dashboard: {
    totalEarnings: 0,
    completedRides: 0,
    upcomingRides: 0,
    averageRating: 0,
    totalReviews: 0,
    monthlyEarnings: 0,
    previousMonthEarnings: 0,
  },

  weeklyEarnings: [],
  rides: [],

  isLoading: false,
  error: null,
};



export const getDriverDashboardThunk = createAsyncThunk(
  "driverDashboard/getDriverDashboard",
  async (_, { rejectWithValue }) => {
    try {
      return await getDriverDashboardfns();
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch driver dashboard"
      );
    }
  }
);


const driverDashboardSlice = createSlice({
  name: "driverDashboard",
  initialState,

  reducers: {
    clearDriverDashboard: () => initialState,
  },

  extraReducers: (builder) => {
    builder
      .addCase(getDriverDashboardThunk.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    })

    .addCase(getDriverDashboardThunk.fulfilled, (state, action) => {
      state.isLoading = false;

      state.profile = action.payload.profile;
      state.dashboard = action.payload.dashboard;
      state.weeklyEarnings = action.payload.weeklyEarnings;
      state.rides = action.payload.rides;
    })

    .addCase(getDriverDashboardThunk.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string || "Failed to fetch dashboard";
    });
  },
});

export const { clearDriverDashboard } =
  driverDashboardSlice.actions;

export default driverDashboardSlice.reducer;
