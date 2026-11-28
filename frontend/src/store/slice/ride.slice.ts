import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  RideSearchPayload,
  RideState,
} from "../../types/interface/user/ride.interface";
import {
  getUserRideSearchfns,
  userRideBookingfns,
} from "../../api/api-function/ride.function";
import type { BookingRequestPayload } from "../../types/interface/user/booking.interface";

// const initialState: RideState = {
//   searchPayload: {
//     pickupAddress: "",
//     dropAddress: "",
//     pickupCoordinates: [0, 0],
//     dropCoordinates: [0, 0],
//     departureTime: "",
//     startTime: "",
//     endTime: "",
//     vehicleType: "any",
//     seatsRequired: 1,
//     totalFare: 0,
//   },

//   searchResults: {
//     matchingRides: [],
//     nearbyDrivers: [],
//   },

//   counts: null,
//   searchCriteria: null,
//   isLoading: false,
//   isError: null,

//   rideDialog: {
//     open: false,
//     rideType: null,
//     selectedRide: null,
//     dialogState: "DETAILS",
//   seatsRequested: 1,
//   isSubmitting: false,
//   },
// };

const initialState: RideState = {
  searchPayload: {
    pickupAddress: "",
    dropAddress: "",
    pickupCoordinates: [0, 0],
    dropCoordinates: [0, 0],
    departureTime: "",
    startTime: "",
    endTime: "",
    vehicleType: "any",
    seatsRequired: 1,
    totalFare: 0,
  },

  searchResults: {
    matchingRides: [],
    nearbyDrivers: [],
  },

  counts: null,
  searchCriteria: null,
  isLoading: false,
  isError: null,

  driverDetailsDialog: {
    open: false,
    selectedDriver: null,
  },

  rideDialog: {
    open: false,
    rideType: null,
    selectedRide: null,
    seatsRequested: 1,
    isSubmitting: false,
    bookingError: null,
  },
};

export const userRideSearchThunk = createAsyncThunk(
  "user/ride-search",
  async (payload: RideSearchPayload, { rejectWithValue }) => {
    const response = await getUserRideSearchfns(payload);
    console.log("response in userRideSearchThunk", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

export const userRideBookingThunk = createAsyncThunk(
  "user/ride-booking",
  async (payload: BookingRequestPayload, { rejectWithValue }) => {
    const response = await userRideBookingfns(payload);
    console.log("response in userRideBookingThunk", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

const rideSlice = createSlice({
  name: "ride",
  initialState,
  reducers: {
    setSearchPayload: (
      state,
      action: PayloadAction<Partial<RideState["searchPayload"]>>,
    ) => {
      state.searchPayload = {
        ...state.searchPayload,
        ...action.payload,
      };
    },

    // Open driver details dialog
    openDriverDetailsDialog: (state, action: PayloadAction<any>) => {
      state.driverDetailsDialog.open = true;
      state.driverDetailsDialog.selectedDriver = action.payload;
    },

    // Close driver details dialog
    closeDriverDetailsDialog: (state) => {
      state.driverDetailsDialog.open = false;
      state.driverDetailsDialog.selectedDriver = null;
    },

    // Open separate booking dialog
    openRideDialog: (
      state,
      action: PayloadAction<{
        ride: any;
        rideType: "booked" | "new";
      }>,
    ) => {
      state.rideDialog.open = true;
      state.rideDialog.selectedRide = action.payload.ride;
      state.rideDialog.rideType = action.payload.rideType;
      state.rideDialog.seatsRequested = 1;
      state.rideDialog.isSubmitting = false;
      state.rideDialog.bookingError = null;
    },

    // Close booking dialog
    closeRideDialog: (state) => {
      state.rideDialog.open = false;
      state.rideDialog.selectedRide = null;
      state.rideDialog.rideType = null;
      state.rideDialog.seatsRequested = 1;
      state.rideDialog.isSubmitting = false;
      state.rideDialog.bookingError = null;
    },

    // Select seats
    setSeatsRequested: (state, action: PayloadAction<number>) => {
      const selectedRide = state.rideDialog.selectedRide;

      if (!selectedRide) return;

      const availableSeats =
        state.rideDialog.rideType === "new"
          ? selectedRide.totalSeats
          : selectedRide.availableSeats;

      if (action.payload >= 1 && action.payload <= availableSeats) {
        state.rideDialog.seatsRequested = action.payload;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(userRideSearchThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(userRideSearchThunk.fulfilled, (state, action) => {
        console.log("Ride Search function fulfilled", action.payload);

        state.isLoading = false;
        state.isError = null;
        state.searchResults = {
          matchingRides: action.payload.data?.matchingRides || [],
          nearbyDrivers: action.payload.data?.nearbyDrivers || [],
        };
        state.searchPayload = action.payload.searchCriteria;
        state.counts = action.payload.counts || null;
        state.searchCriteria = action.payload.searchCriteria || null;
      })
      .addCase(userRideSearchThunk.rejected, (state, action) => {
        // console.log("Register function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      })

      .addCase(userRideBookingThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(userRideBookingThunk.fulfilled, (state, action) => {
        console.log("Ride Booking function fulfilled", action.payload);

        state.isLoading = false;
        state.isError = null;
      })
      .addCase(userRideBookingThunk.rejected, (state, action) => {
        console.log("Ride Booking function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      });
  },
});

export const {
  setSearchPayload,
  openDriverDetailsDialog,
  closeDriverDetailsDialog,
  openRideDialog,
  closeRideDialog,
  setSeatsRequested,
} = rideSlice.actions;
export default rideSlice.reducer;
