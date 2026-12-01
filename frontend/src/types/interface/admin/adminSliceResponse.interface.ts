import type { ApiResponse, Pagination } from "../global.interface";
import type { Driver, DriverApplication, User } from "../user/user.interface";

export interface getUserResponse extends ApiResponse {
  pagination: Pagination;
  data: User[];
}

export interface getDriverResponse extends ApiResponse {
  pagination: Pagination;
  data: Driver[];
}

export interface userStatusUpdateResponse extends ApiResponse {
  data: User;
}

export interface DriverApplicationResponse extends ApiResponse {
  data: Driver;
}

export interface DriverApplicationReviewResponse extends ApiResponse {
  data: DriverApplication;
}