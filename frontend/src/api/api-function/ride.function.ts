import { endpoint } from "../../services/helper/endpoint";
import type { BookingRequestPayload } from "../../types/interface/user/booking.interface";
import type { RideSearchPayload } from "../../types/interface/user/ride.interface";
import api from "../api";

export const getUserRideSearchfns = async (payload: RideSearchPayload) => {
  try {
    const response = await api.post(`${endpoint.user.search}`, payload);
    console.log("response in post ride search", response);
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Post ride search", error);
    return error?.response?.data;
  }
};

export const userRideBookingfns = async (payload: BookingRequestPayload) => {
  try {
    const response = await api.post(`${endpoint.user.bookingRequest}`, payload);
    return response.data;
  } catch (error: any) {
    console.error(error?.response?.data || error.message);
    return error?.response?.data;
  }
};


export const getUserRideBookingfns = async () => {
  try {
    const response = await api.post(`${endpoint.user.bookingRide}`, );
    return response.data;
  } catch (error: any) {
    console.error(error?.response?.data || error.message);
    return error?.response?.data;
  }
};