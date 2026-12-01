import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";
import type { BookingState, RideRequest } from "../../types/interface/user/booking.interface";
import { getUserRideBookingfns } from "../../api/api-function/ride.function";

const initialState: BookingState = {
  isLoading: false,
  isError: null,
  bookingRequests: [],
  isBookingActive: false,
};

export const getUserBookedRideThunk = createAsyncThunk(
  "user/all-booked-ride",
  async (_, { rejectWithValue }) => {
    const response = await getUserRideBookingfns();
    console.log("response in getUserBookedRideThunk", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUserBookedRideThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getUserBookedRideThunk.fulfilled, (state, action) => {
        console.log("Ride Search function fulfilled", action.payload);

        state.isLoading = false;
        state.isError = null;
        
        state.bookingRequests = action.payload;
        state.isBookingActive = action.payload.some(
    (ride: RideRequest) =>
      ride.status === "pending" || ride.status === "accepted"
  );
      })
      .addCase(getUserBookedRideThunk.rejected, (state, action) => {
        // console.log("Register function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      });
  },
});

export const {} = bookingSlice.actions;
export default bookingSlice.reducer;
