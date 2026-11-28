import type { ApiResponse } from "./global.interface";
import type { User } from "./user/user.interface";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginInputType {
  name: keyof LoginPayload;
  label: string;
  type: string;
  placeholder: string;
}

export interface LoginResponse extends ApiResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}