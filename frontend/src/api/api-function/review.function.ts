import { endpoint } from "../../services/helper/endpoint";
import type { createReviewPayload } from "../../types/interface/review/review.interface";
import api from "../api";

export const createReviewfns = async (payload: createReviewPayload) => {
  try {
    const response = await api.post(
      `${endpoint.review.user}`,
      payload,
    );

    return response.data;
  } catch (error: any) {
    console.error(
      "Error while reviewing driver application:",
      error?.response?.data || error.message,
    );

    return error?.response?.data;
  }
};

export const getDriverAllReviewfns = async (driverId: string) => {
  try {
    const response = await api.get(
      `${endpoint.review.driver}/${driverId}`,
    );
    console.log("getDriverAllReviewfns response", response.data);

    return response.data;
  } catch (error: any) {
    console.error(
      "Error while reviewing driver application:",
      error?.response?.data || error.message,
    );

    return error?.response?.data;
  }
};


export const getAdminReviewsFns = async (params: {
  page: number;
  limit: number;
  search: string;
  rating: string;
}) => {
  try {
    const response = await api.get(`${endpoint.review.admin}`, {
      params
    });

    console.log("response in getAdminReviewsFns");
    
    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Unable to fetch reviews"
    );
  }
};