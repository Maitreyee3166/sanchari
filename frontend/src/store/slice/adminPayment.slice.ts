
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type {
  AdminPaymentParams,
  AdminPaymentsResponse,
  AdminPaymentState,
} from "../../types/interface/admin/payment.interface";
import { getAdminPaymentsfns } from "../../api/api-function/payment.function";

const initialState: AdminPaymentState = {
  payments: [],

  stats: {
    totalRevenue: 0,
    successfulPayments: 0,
    pendingPayments: 0,
    totalRefunds: 0,
    totalTransactions: 0,
  },

  paymentMethods: [],

  pagination: {
    currentPage: 1,
    totalPages: 0,
    totalTransactions: 0,
    limit: 10,
    hasNextPage: false,
    hasPrevPage: false,
  },

  search: "",
  statusFilter: "all",
  methodFilter: "all",

  page: 0,
  rowsPerPage: 10,

  selectedPaymentId: null,

  isLoading: false,
  error: null,
};

// --------------------------------------
// GET ADMIN PAYMENTS
// --------------------------------------

export const getAdminPaymentsThunk = createAsyncThunk<
  AdminPaymentsResponse,
  AdminPaymentParams,
  { rejectValue: string }
>(
  "adminPayment/getAdminPayments",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAdminPaymentsfns(params);

      if (!response?.success) {
        return rejectWithValue(
          response?.message || "Failed to fetch payments"
        );
      }

      return response;
    } catch (error: any) {
      return rejectWithValue(
        error?.message || "Unable to fetch payments"
      );
    }
  }
);

const adminPaymentSlice = createSlice({
  name: "adminPayment",
  initialState,

  reducers: {
    // Search
    setPaymentSearch: (
      state,
      action: PayloadAction<string>
    ) => {
      state.search = action.payload;
      state.page = 0;
    },

    // Status filter
    setPaymentStatusFilter: (
      state,
      action: PayloadAction<string>
    ) => {
      state.statusFilter = action.payload;
      state.page = 0;
    },

    // Payment method filter
    setPaymentMethodFilter: (
      state,
      action: PayloadAction<string>
    ) => {
      state.methodFilter = action.payload;
      state.page = 0;
    },

    // Pagination
    setPaymentPage: (
      state,
      action: PayloadAction<number>
    ) => {
      state.page = action.payload;
    },

    setPaymentRowsPerPage: (
      state,
      action: PayloadAction<number>
    ) => {
      state.rowsPerPage = action.payload;
      state.page = 0;
    },

    // Payment details dialog
    openPaymentDetails: (
      state,
      action: PayloadAction<string>
    ) => {
      state.selectedPaymentId = action.payload;
    },

    closePaymentDetails: (state) => {
      state.selectedPaymentId = null;
    },

    // Reset filters
    resetPaymentFilters: (state) => {
      state.search = "";
      state.statusFilter = "all";
      state.methodFilter = "all";
      state.page = 0;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getAdminPaymentsThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(
        getAdminPaymentsThunk.fulfilled,
        (state, action) => {
          state.isLoading = false;

          state.payments = action.payload.payments;
          state.stats = action.payload.stats;
          state.paymentMethods =
            action.payload.paymentMethods;
          state.pagination = action.payload.pagination;
        }
      )

      .addCase(
        getAdminPaymentsThunk.rejected,
        (state, action) => {
          state.isLoading = false;
          state.error =
            action.payload || "Unable to fetch payments";
        }
      );
  },
});

export const {
  setPaymentSearch,
  setPaymentStatusFilter,
  setPaymentMethodFilter,
  setPaymentPage,
  setPaymentRowsPerPage,
  openPaymentDetails,
  closePaymentDetails,
  resetPaymentFilters,
} = adminPaymentSlice.actions;

export default adminPaymentSlice.reducer;
