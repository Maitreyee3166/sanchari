import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  RideSearchPayload,
  RideState,
} from "../../types/interface/user/ride.interface";
import { getUserRideSearchfns } from "../../api/api-function/ride.function";

const initialState = {

};


const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    
  },
  extraReducers: (builder) => {
    builder
      
  },
});

export const {  } = bookingSlice.actions;
export default bookingSlice.reducer;
