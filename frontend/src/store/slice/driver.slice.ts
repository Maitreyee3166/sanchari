import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DriverState, UpdateAvailabilityPayload } from "../../types/interface/driver/driver.interface";
import { getDriverAvailabilityfns } from "../../api/api-function/driver.function";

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
};

export const updateAvailabilityThunk = createAsyncThunk(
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
      })
      .addCase(updateAvailabilityThunk.rejected, (state, action) => {
        console.log("getAdminUsersThunk function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      });
  },
});

export const { handleOpenDialog, handleCloseDialog, setTotalSeats } = driverSlice.actions;
export default driverSlice.reducer;
