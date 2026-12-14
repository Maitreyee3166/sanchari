import { endpoint } from "../../services/helper/endpoint";
import type { GetDriverMyRidesPayload, UpdateAvailabilityPayload } from "../../types/interface/driver/driver.interface";
import api from "../api";

export const getDriverAvailabilityfns = async (
  payload: UpdateAvailabilityPayload,
) => {
  try {
    const response = await api.patch(`${endpoint.driver.isAvailable}`, payload);
    console.log("response in getDriverAvailabilityfns");
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Get driver List", error);
    return error?.response?.data;
  }
};


export const getDriverRideRequestsfns = async () => {
  try {
    const response = await api.get(`${endpoint.ride.driver.rideRequests}`);
    console.log("response in getDriverRideRequestsfns");
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In getDriverRideRequestsfns", error);
    return error?.response?.data;
  }
};

export const getRideRequestsAcceptfns = async (id: string) => {
  try {
    const response = await api.patch(`${endpoint.ride.driver.acceptRequest}/${id}`);
    console.log("response in getDriverRideRequestsfns");
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In getDriverRideRequestsfns", error);
    return error?.response?.data;
  }
};

export const getRideRequestsRejectfns = async (id: string) => {
  try {
    const response = await api.patch(`${endpoint.ride.driver.rejectRequest}/${id}`);
    console.log("response in getDriverRideRequestsfns");
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In getDriverRideRequestsfns", error);
    return error?.response?.data;
  }
};


export const getDriverActiveRidefns = async (bookingId: string) => {
  try {
    const response = await api.get(`${endpoint.ride.driver.activeRide}/${bookingId}`);
    console.log("response in getDriverActiveRidefns");
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In getDriverActiveRidefns", error);
    return error?.response?.data;
  }
};


export const completedRidefns = async (bookingId: string) => {
  try {
    const response = await api.patch(`${endpoint.ride.driver.completedRide}/${bookingId}`);
    console.log("response in completedRidefns");
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In completedRidefns", error);
    return error?.response?.data;
  }
};


export const getDriverAllRidefns = async (
  params?: GetDriverMyRidesPayload
) => {
  try {
    const response = await api.get(endpoint.ride.driver.allRides, {
      params,
    });

    return response.data;
  } catch (error: any) {
    console.error("Error in getDriverAllRidefns:", error);
    throw error?.response?.data || error;
  }
};


export const getDriverDashboardfns = async () => {
  try {
    const response = await api.get(endpoint.driver.dashboard);
    console.log("response in getDriverDashboardfns", response.data);
    
    return response.data;
  } catch (error) {
    return error;
  }
};