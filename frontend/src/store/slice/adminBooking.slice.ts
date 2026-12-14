
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";



import type {
  AdminBookingParams,
  AdminBookingState,
} from "../../types/interface/admin/booking.interface";
import { getAdminBookingsfns } from "../../api/api-function/admin.function";

export const getAdminBookingsThunk = createAsyncThunk(
  "adminBooking/getAdminBookings",
  async (params: AdminBookingParams, { rejectWithValue }) => {
    try {
      return await getAdminBookingsfns(params);
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Unable to fetch bookings"
      );
    }
  }
);

const initialState: AdminBookingState = {
  bookings: [],

  stats: {
    totalBookings: 0,
    confirmedBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    cancelledBookings: 0,
  },

  pagination: {
    currentPage: 1,
    totalPages: 0,
    totalBookings: 0,
    limit: 10,
    hasNextPage: false,
    hasPrevPage: false,
  },

  search: "",
  statusFilter: "all",
  paymentFilter: "all",

  page: 0,
  rowsPerPage: 5,

  selectedBookingId: null,

  isLoading: false,
  error: null,
};

const adminBookingSlice = createSlice({
  name: "adminBooking",
  initialState,

  reducers: {
    setAdminBookingSearch: (state, action) => {
      state.search = action.payload;
      state.page = 0;
    },

    setAdminBookingStatus: (state, action) => {
      state.statusFilter = action.payload;
      state.page = 0;
    },

    setAdminBookingPaymentFilter: (state, action) => {
      state.paymentFilter = action.payload;
      state.page = 0;
    },

    setAdminBookingPage: (state, action) => {
      state.page = action.payload;
    },

    setAdminBookingRowsPerPage: (state, action) => {
      state.rowsPerPage = action.payload;
      state.page = 0;
    },

    openAdminBookingDetails: (state, action) => {
      state.selectedBookingId = action.payload;
    },

    closeAdminBookingDetails: (state) => {
      state.selectedBookingId = null;
    },

    resetAdminBookingFilters: (state) => {
      state.search = "";
      state.statusFilter = "all";
      state.paymentFilter = "all";
      state.page = 0;
      state.rowsPerPage = 5;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getAdminBookingsThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getAdminBookingsThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.bookings = action.payload.bookings;
        state.stats = action.payload.stats;
        state.pagination = action.payload.pagination;
      })

      .addCase(getAdminBookingsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setAdminBookingSearch,
  setAdminBookingStatus,
  setAdminBookingPaymentFilter,
  setAdminBookingPage,
  setAdminBookingRowsPerPage,
  openAdminBookingDetails,
  closeAdminBookingDetails,
  resetAdminBookingFilters,
} = adminBookingSlice.actions;

export default adminBookingSlice.reducer;
