import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  DriverMyRide,
  DriverMyRidesResponse,
  DriverRideCategory,
  DriverState,
  GetDriverMyRidesPayload,
  UpdateAvailabilityPayload,
} from "../../types/interface/driver/driver.interface";
import {
  completedRidefns,
  getDriverActiveRidefns,
  getDriverAllRidefns,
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

  allRides: [],
  allRideCounts: {
    all: 0,
    upcoming: 0,
    ongoing: 0,
    completed: 0,
    cancelled: 0,
  },
  pagination: {
    currentPage: 1,
    limit: 5,
    totalRides: 0,
    totalPages: 0,
  },
  selectedRideStatus: "all",
  allRidesLoading: false,
  allRidesError: null,
  allRideSearch: "",
  selectedAllRide: null,
  rideRequestsResponse: null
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

export const allRidesThunk = createAsyncThunk(
  "driver/all-rides",
  async (_, { rejectWithValue }) => {
    try {
      const result = await getDriverAllRidefns();

      if (!result.success) {
        return rejectWithValue(result.message);
      }

      return result.data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Something went wrong",
      );
    }
  },
);

// <
//   DriverMyRidesResponse,
//   GetDriverMyRidesPayload | undefined,
//   { rejectValue: string }
// >
export const getDriverAllRidesThunk = createAsyncThunk<
  DriverMyRidesResponse,
  GetDriverMyRidesPayload | undefined,
  { rejectValue: string }
>("driver/getDriverAllRides", async (params, { rejectWithValue }) => {
  try {
    const response = await getDriverAllRidefns(params);

    if (!response?.success) {
      return rejectWithValue(response?.message || "Failed to fetch all rides");
    }

    return response;
  } catch (error: any) {
    return rejectWithValue(
      error?.message || "Something went wrong while fetching all rides",
    );
  }
});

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

    setSelectedRideStatus: (
      state,
      action: PayloadAction<DriverRideCategory>,
    ) => {
      state.selectedRideStatus = action.payload;
      state.pagination.currentPage = 1;
    },

    setAllRideSearch: (state, action: PayloadAction<string>) => {
      state.allRideSearch = action.payload;
      state.pagination.currentPage = 1;
    },

    setAllRidePage: (state, action: PayloadAction<number>) => {
      state.pagination.currentPage = action.payload;
    },

    setSelectedAllRide: (state, action: PayloadAction<DriverMyRide | null>) => {
      state.selectedAllRide = action.payload;
    },

    clearAllRideFilters: (state) => {
      state.allRideSearch = "";
      state.selectedRideStatus = "all";
      state.pagination.currentPage = 1;
    },

    setPrev: (state) => {
      state.pagination.currentPage = state.pagination.currentPage - 1;
    },
    setNext: (state) => {
      state.pagination.currentPage = state.pagination.currentPage + 1;
    },
    setLimit: (state, action) => {
      state.pagination.limit = action.payload;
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

        state.rideRequestsResponse = action.payload.rideRequestsResponse;

        console.log("rideRequestsResponse in driverRideRequestsAcceptThunk", action.payload.rideRequestsResponse);
        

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

      .addCase(rideCompletedThunk.pending, (state) => {
        // console.log("response in rideCompletedThunk fullfilled", action);
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(rideCompletedThunk.fulfilled, (state) => {
        state.isLoading = false;

        if (state.activeRide) {
          state.activeRide.status = "completed";
        }
      })

      .addCase(rideCompletedThunk.rejected, (state, action) => {
        state.isLoading = false;

        state.isError = action?.payload as string;
      })

      .addCase(getDriverAllRidesThunk.pending, (state) => {
        state.allRidesLoading = true;
        state.allRidesError = null;
      })

      .addCase(getDriverAllRidesThunk.fulfilled, (state, action) => {
        console.log("getDriverAllRidesThunk fulfilled", action.payload);

        state.allRidesLoading = false;

        state.allRides = action.payload.data;
        state.pagination = action.payload.pagination;
      })

      .addCase(getDriverAllRidesThunk.rejected, (state, action) => {
        state.allRidesLoading = false;
        state.allRidesError = action.payload || "Failed to fetch all rides";
      });
  },
});

export const {
  handleOpenDialog,
  handleCloseDialog,
  setTotalSeats,
  setActiveDriverCoordinates,
  setSelectedRideStatus,
  setAllRideSearch,
  setAllRidePage,
  setSelectedAllRide,
  clearAllRideFilters,
  setLimit,
  setNext,
  setPrev,
} = driverSlice.actions;

export default driverSlice.reducer;
