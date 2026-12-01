import type { ApiResponse } from "../global.interface";
import type { RideRequest } from "../user/ride.interface";
import type { DriverRideRequest } from "./driver.interface";


export interface UpdateDriverAvailabilityResponse extends ApiResponse{
    data: DriverRideRequest[];
}

export interface DriverRideAcceptResponse extends ApiResponse{
  data: {
    ride: RideRequest;
    rideRequest: RideRequest[];
  };
}

export interface DriverRideRequestRejectResponse extends ApiResponse{
  data: {
    ride: RideRequest;
    rideRequest: RideRequest;
  };
}