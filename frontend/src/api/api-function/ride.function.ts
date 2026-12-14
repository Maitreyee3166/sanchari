import { endpoint } from "../../services/helper/endpoint";
import type { AdminRideParams, AdminRideResponse } from "../../types/interface/admin/ride.interface";
import type { BookingRequestPayload } from "../../types/interface/user/booking.interface";
import type { RideSearchPayload } from "../../types/interface/user/ride.interface";
import api from "../api";

export const getUserRideSearchfns = async (payload: RideSearchPayload) => {
  try {
    const response = await api.post(`${endpoint.ride.user.search}`, payload);
    console.log("response in post ride search", response);
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Post ride search", error);
    return error?.response?.data;
  }
};

export const userRideBookingfns = async (payload: BookingRequestPayload) => {
  try {
    const response = await api.post(`${endpoint.ride.user.bookingRequest}`, payload);
    return response.data;
  } catch (error: any) {
    console.error(error?.response?.data || error.message);
    // return error?.response?.data;
     throw error?.response?.data || error;
  }
};

export const getUserCurrentBookingRidefns = async () => {
  try {
    const response = await api.get(`${endpoint.ride.user.currentRide}`);

    console.log("getUserCurrentBookingRidefns", response.data);
    
    return response.data;
  } catch (error: any) {
    console.error(error?.response?.data || error.message);
    return error?.response?.data;
  }
};

export const getUserRideBookingfns = async () => {
  try {
    const response = await api.get(`${endpoint.ride.user.bookingRide}`, );
    return response.data;
  } catch (error: any) {
    console.error(error?.response?.data || error.message);
    return error?.response?.data;
  }
};


export const getAdminRidesfns = async (
  params: AdminRideParams
): Promise<AdminRideResponse> => {
  try {
    const response = await api.get(`${endpoint.ride.admin}`, {
      params,
    });

    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message ||
        "Unable to fetch admin rides"
    );
  }
};

