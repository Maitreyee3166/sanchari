
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";



import type {
  AdminRideParams,
  AdminRideState,
} from "../../types/interface/admin/ride.interface";
import { getAdminRidesfns } from "../../api/api-function/ride.function";

export const getAdminRidesThunk = createAsyncThunk(
  "adminRide/getAdminRides",
  async (params: AdminRideParams, { rejectWithValue }) => {
    try {
      return await getAdminRidesfns(params);
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Unable to fetch rides"
      );
    }
  }
);

const initialState: AdminRideState = {
  rides: [],

  stats: {
    totalRides: 0,
    completedRides: 0,
    ongoingRides: 0,
    pendingRides: 0,
    cancelledRides: 0,
    totalRevenue: 0,
  },

  pagination: {
    currentPage: 1,
    totalPages: 0,
    totalRides: 0,
    limit: 10,
    hasNextPage: false,
    hasPrevPage: false,
  },

  search: "",
  statusFilter: "all",

  page: 0,
  rowsPerPage: 10,

  selectedRideId: null,

  isLoading: false,
  error: null,
};

const adminRideSlice = createSlice({
  name: "adminRide",
  initialState,

  reducers: {
    setAdminRideSearch: (state, action) => {
      state.search = action.payload;
      state.page = 0;
    },

    setAdminRideStatus: (state, action) => {
      state.statusFilter = action.payload;
      state.page = 0;
    },

    setAdminRidePage: (state, action) => {
      state.page = action.payload;
    },

    setAdminRideRowsPerPage: (state, action) => {
      state.rowsPerPage = action.payload;
      state.page = 0;
    },

    openAdminRideDetails: (state, action) => {
      state.selectedRideId = action.payload;
    },

    closeAdminRideDetails: (state) => {
      state.selectedRideId = null;
    },

    resetAdminRideFilters: (state) => {
      state.search = "";
      state.statusFilter = "all";
      state.page = 0;
      state.rowsPerPage = 10;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getAdminRidesThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getAdminRidesThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.rides = action.payload.rides;
        state.stats = action.payload.stats;
        state.pagination = action.payload.pagination;
      })

      .addCase(getAdminRidesThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setAdminRideSearch,
  setAdminRideStatus,
  setAdminRidePage,
  setAdminRideRowsPerPage,
  openAdminRideDetails,
  closeAdminRideDetails,
  resetAdminRideFilters,
} = adminRideSlice.actions;

export default adminRideSlice.reducer;
