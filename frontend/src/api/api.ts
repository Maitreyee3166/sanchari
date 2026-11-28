// import axios from "axios";
// import { toast } from "sonner";
// import { forceLogout } from "../services/helper/global.helper";
// import Cookies from "js-cookie";

// const api = axios.create({ baseURL: import.meta.env.VITE_SERVER_URL });

// api.interceptors.request.use(
//   (config) => {
//     const token = Cookies.get("accessToken");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   },
// );

// api.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   async (error) => {
//     const originalRequest = error.config;
//     console.log("error coming in interceptor", error?.response);
//     if (error?.response?.status === 401 || error?.response?.status === 403) {
//       originalRequest._retry = true;
//       //   toast.error(error?.response?.data?.message);
//       //   forceLogout();
//       const refreshToken = Cookies.get("refreshToken");
//       if (!refreshToken) {
//         forceLogout();
//         return Promise.reject(error);
//       }
//       try {
//         const response = await axios.post(
//           `${import.meta.env.VITE_SERVER_URL}/api/auth/refresh-token`,
//           { refreshToken },
//         );

//         const accessToken = response?.data?.accessToken;
//         Cookies.set("accessToken", accessToken);
//         originalRequest.headers.Authorization = `Bearer ${accessToken}`;
//         return api(originalRequest);
//         // console.log("Response refresh Token", response);
//       } catch (error) {
//         toast.error(error?.response?.data?.message);
//         forceLogout();
//       }
//     }
//     return Promise.reject(error);
//   },
// );
// export default api;


import axios from "axios";
import { toast } from "sonner";
import { forceLogout } from "../services/helper/global.helper";
import Cookies from "js-cookie";

const api = axios.create({ baseURL: import.meta.env.VITE_SERVER_URL });

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    const status = error.response?.status;
    const requestUrl = originalRequest.url || "";

    // Don't refresh token for authentication endpoints
    const authEndpoints = [
      "/api/auth/login",
      "/api/auth/register",
      "/api/auth/verify-email",
      "/api/auth/resend-otp",
      "/api/auth/forgot-password",
      "/api/auth/reset-password",
      "/api/auth/refresh-token",
    ];

    const isAuthEndpoint = authEndpoints.some((endpoint) =>
      requestUrl.includes(endpoint),
    );

    // Only handle expired access token (401)
    if (status !== 401 || isAuthEndpoint || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    const refreshToken = Cookies.get("refreshToken");

    if (!refreshToken) {
      forceLogout();
      return Promise.reject(error);
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/api/auth/refresh-token`,
        { refreshToken },
      );

      const accessToken = response.data?.accessToken;

      if (!accessToken) {
        throw new Error("Access token not received");
      }

      Cookies.set("accessToken", accessToken);

      originalRequest.headers.Authorization = `Bearer ${accessToken}`;

      return api(originalRequest);
    } catch (refreshError: unknown) {
      const message = axios.isAxiosError(refreshError)
        ? refreshError.response?.data?.message
        : refreshError instanceof Error
          ? refreshError.message
          : "Session expired. Please login again.";

      toast.error(message || "Session expired. Please login again.");

      forceLogout();

      return Promise.reject(refreshError);
    }
  },
);
export default api;
