import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type { AdminDashboardState } from "../../types/interface/admin/adminDashboard.interface";
import { getAdminDashboardStatsfns } from "../../api/api-function/admin.function";

const initialState: AdminDashboardState = {
  stats: {
    totalUsers: 0,
    verifiedDrivers: 0,
    totalRides: 0,
    totalComplaints: 0,
  },
  rideActivity: [],
  isLoading: false,
  error: null,
};

export const getAdminDashboardStatsThunk = createAsyncThunk(
  "adminDashboard/getStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAdminDashboardStatsfns();

      if (!response.success) {
        return rejectWithValue(response.message);
      }

      return {
        stats: response.stats,
        rideActivity: response.rideActivity ?? [],
      };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Something went wrong",
      );
    }
  },
);

const adminDashboardSlice = createSlice({
  name: "adminDashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAdminDashboardStatsThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getAdminDashboardStatsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.stats = action.payload.stats;
        state.rideActivity = action.payload.rideActivity ?? [];
      })
      .addCase(getAdminDashboardStatsThunk.rejected, (state, action) => {
        state.isLoading = false;
        // state.error = action?.payload?.message as string;
        state.error = action?.payload as string;
      });
  },
});

export default adminDashboardSlice.reducer;
