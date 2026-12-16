// import {
//   createAsyncThunk,
//   createSlice,
//   type PayloadAction,
// } from "@reduxjs/toolkit";
// import type {
//   Booking,
//   BookingState,
//   DriverLocation,
// } from "../../types/interface/user/booking.interface";
// import { getUserCurrentBookingRidefns, getUserRideBookingfns } from "../../api/api-function/ride.function";
// import type { Coordinates } from "../../types/type/map.type";


// const initialState: BookingState = {
//   bookingRequests: [],
//   myBookings: [],
//   selectedBooking: null,
//   isLoading: false,
//   isError: false,
//   driverLocation: null,
//   activeBooking: null,
//   currentBooking: null,

//   errorMessage: "",

//   routeCoordinates: [],
//   isRouteLoading: false,
// };

// export const getUserBookedRideThunk = createAsyncThunk(
//   "user/all-booked-ride",
//   async (_, { rejectWithValue }) => {
//     const response = await getUserRideBookingfns();
//     console.log("response in getUserBookedRideThunk", response);
//     if (response.success) {
//       return response;
//     } else {
//       return rejectWithValue(response);
//     }
//   },
// );

// export const getUserCurrentBookedRideThunk = createAsyncThunk(
//   "user/current-booked-ride",
//   async (_, { rejectWithValue }) => {
//     const response = await getUserCurrentBookingRidefns();
//     console.log("response in getUserCurrentBookingRide thunk", response);
//     if (response.success) {
//       return response;
//     } else {
//       return rejectWithValue(response);
//     }
//   },
// );

// export const fetchRoadRouteThunk = createAsyncThunk<
//   Coordinates[],
//   Coordinates[],
//   { rejectValue: string }
// >("booking/fetchRoadRoute", async (points, { rejectWithValue, signal }) => {
//   try {
//     // Leaflet coordinates: [latitude, longitude]
//     // OSRM coordinates: longitude,latitude
//     const coordinates = points.map(([lat, lng]) => `${lng},${lat}`).join(";");

//     const response = await fetch(
//       `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson`,
//       { signal },
//     );

//     if (!response.ok) {
//       return rejectWithValue("Unable to fetch road route.");
//     }

//     const data = await response.json();

//     if (data.code !== "Ok" || !data.routes?.length) {
//       return rejectWithValue("No road route found.");
//     }

//     // Convert [longitude, latitude] into [latitude, longitude]
//     return data.routes[0].geometry.coordinates.map(
//       ([lng, lat]: [number, number]): Coordinates => [lat, lng],
//     );
//   } catch (error) {
//     if (error instanceof Error && error.name === "AbortError") {
//       throw error;
//     }

//     return rejectWithValue("Road route request failed.");
//   }
// });

// const bookingSlice = createSlice({
//   name: "booking",
//   initialState,
//   reducers: {
//     updateDriverLocation: (state, action: PayloadAction<DriverLocation>) => {
//       state.driverLocation = action.payload;
//     },

//     setActiveBooking: (state, action: PayloadAction<Booking | null>) => {
//       state.activeBooking = action.payload;
//     },

//     setDriverLocation: (state, action: PayloadAction<DriverLocation>) => {
//       state.driverLocation = action.payload;
//     },

//     setBookingError: (state, action: PayloadAction<string>) => {
//       state.errorMessage = action.payload;
//     },

//     setBookingPaymentStatus: (state, action) => {
//       if (
//         state.activeBooking &&
//         String(state.activeBooking._id) === String(action.payload.bookingId)
//       ) {
//         state.activeBooking.paymentStatus = "paid";
//       }
//     },
//   },

//   extraReducers: (builder) => {
//     builder
//       .addCase(getUserBookedRideThunk.pending, (state) => {
//         state.isLoading = true;
//         state.isError = false;
//         state.errorMessage = "";
//       })
      
//       .addCase(getUserBookedRideThunk.fulfilled, (state, action) => {
//         console.log("getUserBookedRideThunk response", action.payload);

//         state.isLoading = false;
//         state.isError = false;
//         state.errorMessage = "";

//         state.myBookings = action.payload.data || [];

//         const active =
//           state.myBookings.find(
//             (booking) =>
//               booking.bookingStatus === "confirmed" ||
//               booking.bookingStatus === "ongoing",
//           ) ||
//           state.myBookings.find(
//             (booking) => booking.bookingStatus === "completed",
//           );

//         state.activeBooking = active || null;

//         if (!active) {
//           state.errorMessage = "No booking found.";
//         }

//         state.activeBooking = active || null;

//         if (!active) {
//           state.errorMessage = "No active booking found.";
//         }
//       })
//       .addCase(getUserBookedRideThunk.rejected, (state) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.errorMessage = "Unable to load booking details.";
//       })

//       .addCase(fetchRoadRouteThunk.pending, (state) => {
//         state.isRouteLoading = true;
//       })
//       .addCase(fetchRoadRouteThunk.fulfilled, (state, action) => {
//         state.isRouteLoading = false;
//         state.routeCoordinates = action.payload;
//       })
//       .addCase(fetchRoadRouteThunk.rejected, (state) => {
//         state.isRouteLoading = false;
//         state.routeCoordinates = [];
//       })

//       .addCase(getUserCurrentBookedRideThunk.fulfilled, (state, action) => {
//         console.log("getUserCurrentBookedRideThunk response", action.payload);

//         state.isLoading = false;
//         state.isError = false;
//         state.errorMessage = "";

//         state.currentBooking = action.payload.data || [];

//       })
//   },
// });

// export const {
//   updateDriverLocation,
//   setActiveBooking,
//   setDriverLocation,
//   setBookingError,
//   setBookingPaymentStatus,
// } = bookingSlice.actions;
// export default bookingSlice.reducer;



import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type {
  Booking,
  BookingState,
  DriverLocation,
  FareUpdatedPayload,
} from "../../types/interface/user/booking.interface";

import {
  getUserCurrentBookingRidefns,
  getUserRideBookingfns,
} from "../../api/api-function/ride.function";

import type { Coordinates } from "../../types/type/map.type";

const initialState: BookingState = {
  bookingRequests: [],
  myBookings: [],
  selectedBooking: null,
  isLoading: false,
  isError: false,
  driverLocation: null,
  activeBooking: null,
  currentBooking: null,
  errorMessage: "",
  routeCoordinates: [],
  isRouteLoading: false,
};

export const getUserBookedRideThunk = createAsyncThunk(
  "user/all-booked-ride",
  async (_, { rejectWithValue }) => {
    const response = await getUserRideBookingfns();

    console.log("response in getUserBookedRideThunk", response);

    if (response.success) {
      return response;
    }

    return rejectWithValue(response);
  }
);

export const getUserCurrentBookedRideThunk = createAsyncThunk(
  "user/current-booked-ride",
  async (_, { rejectWithValue }) => {
    const response = await getUserCurrentBookingRidefns();

    console.log("response in getUserCurrentBookingRideThunk", response);

    if (response.success) {
      return response;
    }

    return rejectWithValue(response);
  }
);

export const fetchRoadRouteThunk = createAsyncThunk<
  Coordinates[],
  Coordinates[],
  { rejectValue: string }
>(
  "booking/fetchRoadRoute",
  async (points, { rejectWithValue, signal }) => {
    try {
      // Leaflet: [latitude, longitude]
      // OSRM: longitude,latitude
      const coordinates = points
        .map(([lat, lng]) => `${lng},${lat}`)
        .join(";");

      const response = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson`,
        { signal }
      );

      if (!response.ok) {
        return rejectWithValue("Unable to fetch road route.");
      }

      const data = await response.json();

      if (data.code !== "Ok" || !data.routes?.length) {
        return rejectWithValue("No road route found.");
      }

      return data.routes[0].geometry.coordinates.map(
        ([lng, lat]: [number, number]): Coordinates => [lat, lng]
      );
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        throw error;
      }

      return rejectWithValue("Road route request failed.");
    }
  }
);

const bookingSlice = createSlice({
  name: "booking",
  initialState,

  reducers: {
    updateDriverLocation: (
      state,
      action: PayloadAction<DriverLocation>
    ) => {
      state.driverLocation = action.payload;
    },

    setActiveBooking: (
      state,
      action: PayloadAction<Booking | null>
    ) => {
      state.activeBooking = action.payload;
    },

    setDriverLocation: (
      state,
      action: PayloadAction<DriverLocation>
    ) => {
      state.driverLocation = action.payload;
    },

    setBookingError: (
      state,
      action: PayloadAction<string>
    ) => {
      state.errorMessage = action.payload;
    },

    setBookingPaymentStatus: (
      state,
      action: PayloadAction<{ bookingId: string }>
    ) => {
      if (
        state.activeBooking &&
        String(state.activeBooking._id) ===
          String(action.payload.bookingId)
      ) {
        state.activeBooking.paymentStatus = "paid";
      }

      const booking = state.myBookings.find(
        (item) =>
          String(item._id) === String(action.payload.bookingId)
      );

      if (booking) {
        booking.paymentStatus = "paid";
      }
    },

    // Update fare immediately when the backend emits fareUpdated.
    updateBookingFare: (
      state,
      action: PayloadAction<FareUpdatedPayload>
    ) => {
      const {
        bookingId,
        fare,
        originalFare,
        fareUpdatedAt,
      } = action.payload;

      const applyFareUpdate = (booking: Booking) => {
        booking.fare = fare;

        if (originalFare !== undefined) {
          booking.originalFare = originalFare;
        }

        booking.fareUpdatedAt = fareUpdatedAt ?? null;
      };

      // Update all bookings in the user's booking list.
      const booking = state.myBookings.find(
        (item) => String(item._id) === String(bookingId)
      );

      if (booking) {
        applyFareUpdate(booking);
      }

      // Update currently selected active booking.
      if (
        state.activeBooking &&
        String(state.activeBooking._id) === String(bookingId)
      ) {
        applyFareUpdate(state.activeBooking);
      }

      // Update selected booking if its dialog/page is open.
      if (
        state.selectedBooking &&
        String(state.selectedBooking._id) === String(bookingId)
      ) {
        applyFareUpdate(state.selectedBooking);
      }

      // Update current booking if it represents this booking.
      if (
        state.currentBooking &&
        String(state.currentBooking._id) === String(bookingId)
      ) {
        state.currentBooking.fare = fare;

        if (originalFare !== undefined) {
          state.currentBooking.originalFare = originalFare;
        }

        state.currentBooking.fareUpdatedAt = fareUpdatedAt ?? null;
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getUserBookedRideThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })

      .addCase(getUserBookedRideThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.errorMessage = "";

        state.myBookings = action.payload.data || [];

        const active =
          state.myBookings.find(
            (booking) =>
              booking.bookingStatus === "confirmed" ||
              booking.bookingStatus === "ongoing"
          ) ||
          state.myBookings.find(
            (booking) => booking.bookingStatus === "completed"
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
      })

      .addCase(fetchRoadRouteThunk.pending, (state) => {
        state.isRouteLoading = true;
      })

      .addCase(fetchRoadRouteThunk.fulfilled, (state, action) => {
        state.isRouteLoading = false;
        state.routeCoordinates = action.payload;
      })

      .addCase(fetchRoadRouteThunk.rejected, (state) => {
        state.isRouteLoading = false;
        state.routeCoordinates = [];
      })

      .addCase(getUserCurrentBookedRideThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })

      .addCase(getUserCurrentBookedRideThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.errorMessage = "";

        state.currentBooking = action.payload.data ?? null;
      })

      .addCase(getUserCurrentBookedRideThunk.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = "Unable to load current booking.";
      });
  },
});

export const {
  updateDriverLocation,
  setActiveBooking,
  setDriverLocation,
  setBookingError,
  setBookingPaymentStatus,
  updateBookingFare,
} = bookingSlice.actions;

export default bookingSlice.reducer;
