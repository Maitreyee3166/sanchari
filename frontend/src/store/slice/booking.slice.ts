import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  Booking,
  BookingState,
  DriverLocation,
  RideRequest,
} from "../../types/interface/user/booking.interface";
import { getUserRideBookingfns } from "../../api/api-function/ride.function";
// import type { DriverLocation } from "../../types/interface/user/ride.interface";

// const initialState: BookingState = {
//   isLoading: false,
//   isError: null,
//   bookingRequests: [],
//   isBookingActive: false,
// };

const initialState: BookingState = {
  bookingRequests: [],
  myBookings: [],
  selectedBooking: null,
  isLoading: false,
  isError: false,
  driverLocation: null,
  activeBooking: null,

  errorMessage: "",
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
  reducers: {
    updateDriverLocation: (state, action: PayloadAction<DriverLocation>) => {
      state.driverLocation = action.payload;
    },

    setActiveBooking: (state, action: PayloadAction<Booking | null>) => {
      state.activeBooking = action.payload;
    },

    setDriverLocation: (state, action: PayloadAction<DriverLocation>) => {
      state.driverLocation = action.payload;
    },

    setBookingError: (state, action: PayloadAction<string>) => {
      state.errorMessage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      //     .addCase(getUserBookedRideThunk.pending, (state) => {
      //       state.isLoading = true;
      //       state.isError = null;
      //     })
      //     .addCase(getUserBookedRideThunk.fulfilled, (state, action) => {
      //       console.log("Ride Search function fulfilled", action.payload);

      //       state.isLoading = false;
      //       state.isError = null;

      //       state.bookingRequests = action.payload;
      //       state.isBookingActive = action.payload.some(
      //   (ride: RideRequest) =>
      //     ride.status === "pending" || ride.status === "accepted"
      // );
      //     })
      //     .addCase(getUserBookedRideThunk.rejected, (state, action) => {
      //       // console.log("Register function reject", action);
      //       state.isLoading = false;
      //       state.isError = action?.payload?.message as string;
      //     });

      .addCase(getUserBookedRideThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      // .addCase(getUserBookedRideThunk.fulfilled, (state, action) => {

      //   console.log("getUserBookedRideThunk response", action.payload);

      //   state.isLoading = false;
      //   state.myBookings = action.payload.data || [];

      //   const active = state.myBookings.find(
      //     (booking) =>
      //       booking.bookingStatus === "confirmed" ||
      //       booking.bookingStatus === "ongoing",
      //   );

      //   state.activeBooking = active || null;

      //   if (!active) {
      //     state.errorMessage = "No active booking found.";
      //   }
      // })

      .addCase(getUserBookedRideThunk.fulfilled, (state, action) => {
        console.log("getUserBookedRideThunk response", action.payload);

        state.isLoading = false;
        state.isError = false;
        state.errorMessage = "";

        state.myBookings = action.payload.data || [];

        const active = state.myBookings.find(
          (booking) =>
            booking.bookingStatus === "confirmed" ||
            booking.bookingStatus === "ongoing",
        );

        state.activeBooking = active || null;

        if (!active) {
          state.errorMessage = "No active booking found.";
        }
      })
      .addCase(getUserBookedRideThunk.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = "Unable to load booking details.";
      });
  },
});

export const {
  updateDriverLocation,
  setActiveBooking,
  setDriverLocation,
  setBookingError,
} = bookingSlice.actions;
export default bookingSlice.reducer;
