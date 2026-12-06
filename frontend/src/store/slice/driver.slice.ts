import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  DriverState,
  UpdateAvailabilityPayload,
} from "../../types/interface/driver/driver.interface";
import {
  completedRidefns,
  getDriverActiveRidefns,
  getDriverAvailabilityfns,
  getDriverRideRequestsfns,
  getRideRequestsAcceptfns,
  getRideRequestsRejectfns,
} from "../../api/api-function/driver.function";
import { getUserRideBookingfns } from "../../api/api-function/ride.function";
import type {
  ApiErrorResponse,
  ApiResponse,
} from "../../types/interface/global.interface";
import type {
  DriverRideRequestRejectResponse,
  UpdateDriverAvailabilityResponse,
} from "../../types/interface/driver/driverSliceResponse.interface";

const initialState: DriverState = {
  isLoading: false,
  isError: null,
  dialog: {
    driverAvailableDialog: false,
    isLoading: false,
    isError: null,
  },
  isOnline: false,
  totalSeats: 1,
  rideRequests: [],
  bookingStatus: "",
  bookingRequests: [],

  isBookingActive: false,
  pickupAddress: null,
  dropAddress: null,

  //  booking: null,
  activeRide: null,
  activeRideLoading: false,
  activeRideError: null,
  driverCoordinates: null,
  roadRoutes: {},
};

export const updateAvailabilityThunk = createAsyncThunk<
  ApiResponse,
  UpdateAvailabilityPayload,
  { rejectValue: ApiErrorResponse }
>(
  "driver/updateAvailability",
  async (payload: UpdateAvailabilityPayload, { rejectWithValue }) => {
    const response = await getDriverAvailabilityfns(payload);
    console.log("response in driver slice", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

export const driverRideRequestThunk = createAsyncThunk<
  UpdateDriverAvailabilityResponse,
  void,
  { rejectValue: ApiErrorResponse }
>("driver/ride-request", async (_, { rejectWithValue }) => {
  const response = await getDriverRideRequestsfns();
  console.log("response in driver slice", response);
  if (response.success) {
    return response;
  } else {
    return rejectWithValue(response);
  }
});

export const driverRideRequestsAcceptThunk = createAsyncThunk(
  "driver/ride-request-accept",
  async (id: string, { rejectWithValue }) => {
    const response = await getRideRequestsAcceptfns(id);
    console.log("response in driver slice", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

export const driverRideRequestsRejectThunk = createAsyncThunk<
  DriverRideRequestRejectResponse,
  string,
  { rejectValue: ApiErrorResponse }
>("driver/ride-request-reject", async (id: string, { rejectWithValue }) => {
  const response = await getRideRequestsRejectfns(id);
  console.log("response in driver slice", response);
  if (response.success) {
    return response;
  } else {
    return rejectWithValue(response);
  }
});

export const getUserBookedRideThunk = createAsyncThunk(
  // <
  // void,
  //   { rejectValue: ApiErrorResponse }
  // >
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

export const getDriverActiveRideThunk = createAsyncThunk(
  "driver/getDriverActiveRide",
  async (bookingId: string, { rejectWithValue }) => {
    try {
      const result = await getDriverActiveRidefns(bookingId);

      if (!result.success) {
        return rejectWithValue(result.message || "Unable to fetch active ride");
      }

      return result.data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Something went wrong",
      );
    }
  },
);

export const getRoadRouteThunk = createAsyncThunk(
  "driver/getRoadRoute",
  async (
    {
      start,
      end,
    }: {
      start: [number, number];
      end: [number, number];
    },
    { rejectWithValue },
  ) => {
    try {
      const url = `https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok || !data.routes?.length) {
        return rejectWithValue("Road route not found");
      }

      return data.routes[0].geometry.coordinates.map(
        ([lng, lat]: [number, number]) => [lat, lng] as [number, number],
      );
    } catch {
      return rejectWithValue("Unable to fetch road route");
    }
  },
);

export const getPassengerRoadRouteThunk = createAsyncThunk(
  "driver/getPassengerRoadRoute",
  async (
    {
      bookingId,
      start,
      end,
    }: {
      bookingId: string;
      start: [number, number];
      end: [number, number];
    },
    { rejectWithValue },
  ) => {
    try {
      const url = `https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok || !data.routes?.length) {
        return rejectWithValue("Road route not found");
      }

      const coordinates: [number, number][] =
        data.routes[0].geometry.coordinates.map(
          ([lng, lat]: [number, number]) => [lat, lng],
        );

      return { bookingId, coordinates };
    } catch {
      return rejectWithValue("Unable to fetch road route");
    }
  },
);

export const rideCompletedThunk = createAsyncThunk(
  "driver/mark-ride-completed",
  async (bookingId: string, { rejectWithValue }) => {
    try {
      const result = await completedRidefns(bookingId);

      if (!result.success) {
        return rejectWithValue(result.message || "Unable to fetch active ride");
      }

      return result.data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Something went wrong",
      );
    }
  },
);

const driverSlice = createSlice({
  name: "driver",
  initialState,
  reducers: {
    handleOpenDialog: (state) => {
      state.dialog.driverAvailableDialog = true;
    },

    handleCloseDialog: (state) => {
      state.dialog.driverAvailableDialog = false;
    },

    setTotalSeats: (state, action: PayloadAction<number>) => {
      state.totalSeats = action.payload;
    },

    setActiveDriverCoordinates: (
      state,
      action: PayloadAction<[number, number]>,
    ) => {
      state.driverCoordinates = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(updateAvailabilityThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(updateAvailabilityThunk.fulfilled, (state, action) => {
        console.log("getAdminUsersThunk function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.isOnline = true;
      })
      .addCase(updateAvailabilityThunk.rejected, (state, action) => {
        console.log("getAdminUsersThunk function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      })

      .addCase(driverRideRequestThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(driverRideRequestThunk.fulfilled, (state, action) => {
        console.log("driverRideRequestThunk function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.rideRequests = action.payload.data;
        console.log(
          "driverRideRequestThunk function fulfilled state.rideRequests",
          state.rideRequests,
        );
        
      })
      .addCase(driverRideRequestThunk.rejected, (state, action) => {
        console.log("driverRideRequestThunk function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      })

      .addCase(driverRideRequestsAcceptThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(driverRideRequestsAcceptThunk.fulfilled, (state, action) => {
        console.log("driverRideRequestsAcceptThunk function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.bookingRequests = action.payload;
        const acceptedRequest = action.payload.data.rideRequest;
        state.pickupAddress = action.payload.data.rideRequest.pickupLocation;
        // console.log("state.pickupAddress", state.pickupAddress);

        state.dropAddress = action.payload.data.rideRequest.dropLocation;
        // console.log(acceptedRequest);
        console.log(
          "driverRideRequestsAcceptThunk state.rideRequests",
          state.rideRequests,
        );

        // console.log(acceptedRequest._id);
        state.rideRequests = state.rideRequests.map((request) =>
          request._id === acceptedRequest._id
            ? { ...request, status: "accepted", rideId: acceptedRequest.rideId }
            : request,
        );
      })
      .addCase(driverRideRequestsAcceptThunk.rejected, (state, action) => {
        console.log("driverRideRequestsAcceptThunk function reject", action);
        state.isLoading = false;
        state.isError = action?.payload as string;
      })

      .addCase(driverRideRequestsRejectThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(driverRideRequestsRejectThunk.fulfilled, (state, action) => {
        console.log("driverRideRequestsAcceptThunk function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        // state.bookingStatus = action.payload;
        const rejectedRequest = action.payload.data.rideRequest;
        console.log(rejectedRequest);
        console.log(
          "driverRideRequestsRejectThunk state.rideRequests",
          state.rideRequests,
        );

        console.log(rejectedRequest._id);
        state.rideRequests = state.rideRequests.map((request) =>
          request._id === rejectedRequest._id
            ? { ...request, status: "rejected", rideId: rejectedRequest.rideId }
            : request,
        );
      })
      .addCase(driverRideRequestsRejectThunk.rejected, (state, action) => {
        console.log("driverRideRequestsAcceptThunk function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      })

      .addCase(getUserBookedRideThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getUserBookedRideThunk.fulfilled, (state, action) => {
        console.log("Ride Search function fulfilled", action.payload);

        state.isLoading = false;
        state.isError = null;

        state.bookingRequests = action.payload;
        const acceptedRequest = action.payload.rideRequest;

        state.rideRequests = state.rideRequests.map((request) =>
          request._id === acceptedRequest._id
            ? { ...request, status: "accepted", rideId: acceptedRequest.rideId }
            : request,
        );
      })
      .addCase(getUserBookedRideThunk.rejected, (state, action) => {
        // console.log("Register function reject", action);
        state.isLoading = false;
        state.isError = action?.payload as string;
      })

      .addCase(getDriverActiveRideThunk.pending, (state) => {
        state.activeRideLoading = true;
        state.activeRideError = null;
      })
      .addCase(getDriverActiveRideThunk.fulfilled, (state, action) => {
        state.activeRideLoading = false;
        state.activeRide = action.payload;
      })
      .addCase(getDriverActiveRideThunk.rejected, (state, action) => {
        state.activeRideLoading = false;
        state.activeRideError =
          (action.payload as string) || "Unable to fetch active ride";
      })
      .addCase(getPassengerRoadRouteThunk.fulfilled, (state, action) => {
        state.roadRoutes[action.payload.bookingId] = action.payload.coordinates;
      })

      .addCase(rideCompletedThunk.pending, (state, action) => {
        // console.log("response in rideCompletedThunk fullfilled", action);
        state.isLoading = true;
        state.isError = null;
        
      })
      .addCase(rideCompletedThunk.fulfilled, (state, action) => {

        console.log("response in rideCompletedThunk fullfilled", action);
        state.isLoading = false;
        state.isError = null;
      })

      
  },
});

export const {
  handleOpenDialog,
  handleCloseDialog,
  setTotalSeats,
  setActiveDriverCoordinates,
} = driverSlice.actions;

export default driverSlice.reducer;
