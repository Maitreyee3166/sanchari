import { endpoint } from "../../services/helper/endpoint";
import type { AdminBookingParams, AdminBookingResponse } from "../../types/interface/admin/booking.interface";
import type { ApplicationApprovePayload } from "../../types/interface/user/user.interface";
import api from "../api";

export const getAdminDriverListfns = async (params: {
  page: number;
  limit: number;
}) => {
  try {
    const response = await api.get(`${endpoint.admin.driver.list}`, {
      params,
    });
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Get driver List", error);
    return error?.response?.data;
  }
};

export const getAdminUserListfns = async (params: {
  page: number;
  limit: number;
}) => {
  try {
    const response = await api.get(`${endpoint.admin.user.list}`, {
      params,
    });
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Get User List", error);
    return error?.response?.data;
  }
};

export const statusUpdateUserfns = async (id:string) => {
  try {
    const response = await api.patch(`${endpoint.admin.user.status}/${id}`);
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In status update", error);
    return error?.response?.data;
  }
};

export const deleteUserfns = async (id: string) => {
  try {
    const response = await api.delete(`${endpoint.admin.user.delete}/${id}`);
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In admin", error);
    return error?.response?.data;
  }
};

export const getAdminAppliedUserListfns = async (userId: string) => {
  try {
    const response = await api.get(`${endpoint.admin.driver.appliedUser}/${userId}`);
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Get User List", error);
    return error?.response?.data;
  }
};

export const adminDriverApprovefns = async (
  userId: string,
  payload: ApplicationApprovePayload,
) => {
  try {
    const response = await api.post(
      `${endpoint.admin.driver.approve}/${userId}`,
      payload,
    );
    
    return response.data;
  } catch (error: any) {
    console.error(
      "Error while reviewing driver application:",
      error?.response?.data || error.message,
    );

    return error?.response?.data || {
      success: false,
      message: "Failed to review driver application",
    };
  }
};

export const getAdminBookingsfns = async (
  params: AdminBookingParams
): Promise<AdminBookingResponse> => {
  try {
    const response = await api.get(`${endpoint.admin.booking}`, {
      params,
    });

    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message ||
        "Unable to fetch admin bookings"
    );
  }
};

export const getAdminDashboardStatsfns = async () => {
  try {
    const response = await api.get(endpoint.admin.dashboard);
    console.log("response in getAdminDashboardStatsfns", response.data);
    
    return response.data;
  } catch (error) {
    return error;
  }
};