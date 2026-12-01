import { endpoint } from "../../services/helper/endpoint";
import type { UpdateAvailabilityPayload } from "../../types/interface/driver/driver.interface";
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
    const response = await api.get(`${endpoint.driver.rideRequests}`);
    console.log("response in getDriverRideRequestsfns");
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In getDriverRideRequestsfns", error);
    return error?.response?.data;
  }
};

export const getRideRequestsAcceptfns = async (id: string) => {
  try {
    const response = await api.patch(`${endpoint.driver.acceptRequest}/${id}`);
    console.log("response in getDriverRideRequestsfns");
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In getDriverRideRequestsfns", error);
    return error?.response?.data;
  }
};

export const getRideRequestsRejectfns = async (id: string) => {
  try {
    const response = await api.patch(`${endpoint.driver.rejectRequest}/${id}`);
    console.log("response in getDriverRideRequestsfns");
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In getDriverRideRequestsfns", error);
    return error?.response?.data;
  }
};



