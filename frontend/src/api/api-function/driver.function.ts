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
