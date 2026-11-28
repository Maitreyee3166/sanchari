import { endpoint } from "../../services/helper/endpoint";
import type { LoginPayload } from "../../types/interface/login.interface";
import type { SignupPayload } from "../../types/interface/signup.interface";
import type { VerifyEmailPayload } from "../../types/interface/verify-email.interface";
import type { ForgotPasswordPayload } from "../../types/interface/forgot-password.interface";
import type { ResetPasswordPayload } from "../../types/interface/reset-password.interface";
import api from "../api";
import Cookie from "js-cookie";
import type { DriverApplicationPayload } from "../../types/interface/driverInput.interface";
import { socket } from "../../socket/socket";
import { registerSocketListeners } from "../../socket/socketListeners";

export const registerfns = async (data: SignupPayload) => {
  try {
    const response = await api.post(`${endpoint.auth.register}`, data);
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Register", error);
    return error?.response?.data;
  }
};

export const verifyEmailfns = async (data: VerifyEmailPayload) => {
  try {
    const response = await api.post(`${endpoint.auth.verifyEmail}`, data);
    console.log("response in verifyEmailfns in api-function", response);
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In verify email", error?.response?.data);
    return error?.response?.data;
  }
};

export const resendotpfns = async (data: string | undefined) => {
  try {
    const response = await api.post(`${endpoint.auth.resendOTP}`, {
      email: data,
    });
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Resend OTP", error);
    return error?.response?.data;
  }
};

export const loginfns = async (data: LoginPayload) => {
  try {
    console.log("data coming login fns", data);
    const response = await api.post(`${endpoint.auth.login}`, data);
    if (response.data.success) {
      Cookie.set("accessToken", response?.data?.accessToken, {
        expires: 15 / (24 * 60),
        secure: true,
        sameSite: "strict",
      });
      Cookie.set("refreshToken", response?.data?.refreshToken, {
        expires: 7,
        secure: true,
        sameSite: "strict",
      });
      Cookie.set("role", response?.data?.user?.role, {
        expires: 7,
        secure: true,
        sameSite: "strict",
      });
      Cookie.set("user", JSON.stringify(response?.data?.user), {
        expires: 7,
        secure: true,
        sameSite: "strict",
      });
    }
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Login", error);
    return error?.response?.data;
  }
};

export const forgotPasswordfns = async (data: ForgotPasswordPayload) => {
  try {
    const response = await api.post(`${endpoint.auth.forgotPassword}`, data);
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Forgot Password", error);
    return error?.response?.data;
  }
};

export const resetPasswordfns = async (data: ResetPasswordPayload) => {
  try {
    const response = await api.post(`${endpoint.auth.resetPassword}`, data);
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Reset Password", error);
    return error?.response?.data;
  }
};

export const logoutfns = async (payload: string) => {
  try {
    const response = await api.post(`${endpoint.auth.logout}`, {
      refreshToken: payload,
    });
    if (response.data.success) {
      Cookie.remove("accessToken");
      Cookie.remove("refreshToken");
      Cookie.remove("role");
      Cookie.remove("user");

    }
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Logout", error);
    return error?.response?.data;
  }
};

export const becomeDriverfns = async (payload: DriverApplicationPayload) => {
  try {
    const response = await api.post(`${endpoint.auth.becomeDriver}`, payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    console.log("Error Coming In Register", error);
    return error?.response?.data;
  }
};
