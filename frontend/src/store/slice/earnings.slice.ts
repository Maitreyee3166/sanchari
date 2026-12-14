
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { DriverEarningsResponse, EarningsPeriod, EarningsState } from "../../types/interface/driver/earnings.interface";
import { getDriverEarningsfns } from "../../api/api-function/payment.function";

const initialState: EarningsState = {
  summary: {
    totalEarnings: 0,
    pendingEarnings: 0,
    totalTransactions: 0,
    completedTransactions: 0,
    pendingTransactions: 0,
  },

  transactions: [],

  pagination: {
    currentPage: 1,
    totalPages: 0,
    totalRecords: 0,
    limit: 5,
  },

  period: "weekly",
  isLoading: false,
  error: null,
};

// Fetch driver earnings
export const getDriverEarningsThunk = createAsyncThunk<
  DriverEarningsResponse,
  { page: number; limit: number },
  { rejectValue: string }
>(
  "earnings/getDriverEarnings",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getDriverEarningsfns(params);

      // API function returns an error message string on failure
      if (typeof response === "string") {
        return rejectWithValue(response);
      }

      if (!response.success) {
        return rejectWithValue(
          response.message || "Unable to fetch earnings"
        );
      }

      return response;
    } catch (error) {
      return rejectWithValue("Unable to fetch driver earnings");
    }
  }
);


const earningsSlice = createSlice({
  name: "earnings",
  initialState,

  reducers: {
    setEarningsPeriod: (state, action: { payload: EarningsPeriod }) => {
      state.period = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getDriverEarningsThunk.pending, (state) => {
  state.isLoading = true;
  state.error = null;
})

.addCase(getDriverEarningsThunk.fulfilled, (state, action) => {
  state.isLoading = false;

  state.summary = action.payload.summary;
  state.transactions = action.payload.data;
  state.pagination = action.payload.pagination;
})

.addCase(getDriverEarningsThunk.rejected, (state, action) => {
  state.isLoading = false;
  state.error = action.payload || "Unable to fetch earnings";
});
  },
});

export const { setEarningsPeriod } = earningsSlice.actions;

export default earningsSlice.reducer;
