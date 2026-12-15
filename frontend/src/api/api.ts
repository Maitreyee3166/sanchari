// import axios from "axios";
// import { toast } from "sonner";
// import Cookies from "js-cookie";

// import { forceLogout } from "../services/helper/global.helper";
// import socket from "../socket/socket";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_SERVER_URL,
//   withCredentials: true,
// });

// // Prevent multiple simultaneous refresh requests
// let isRefreshing = false;

// let failedQueue: {
//   resolve: (token: string) => void;
//   reject: (error: unknown) => void;
// }[] = [];

// const processQueue = (
//   error: unknown,
//   token: string | null = null,
// ) => {
//   failedQueue.forEach((request) => {
//     if (error) {
//       request.reject(error);
//     } else if (token) {
//       request.resolve(token);
//     }
//   });

//   failedQueue = [];
// };

// // REQUEST INTERCEPTOR
// api.interceptors.request.use(
//   (config) => {
//     const token = Cookies.get("accessToken");

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error),
// );

// // RESPONSE INTERCEPTOR
// api.interceptors.response.use(
//   (response) => response,

//   async (error) => {
//     const originalRequest = error.config;

//     if (!originalRequest) {
//       return Promise.reject(error);
//     }

//     const status = error.response?.status;
//     const requestUrl = originalRequest.url || "";

//     // Authentication endpoints must not trigger refresh
//     const authEndpoints = [
//       "/auth/login",
//       "/auth/register",
//       "/auth/verify-email",
//       "/auth/resend-otp",
//       "/auth/forgot-password",
//       "/auth/reset-password",
//       "/auth/refresh-token",
//     ];

//     const isAuthEndpoint = authEndpoints.some((endpoint) =>
//       requestUrl.includes(endpoint),
//     );


//     // Only handle expired access token (401)

//     if (
//       status !== 401 ||
//       isAuthEndpoint ||
//       originalRequest._retry
//     ) {
//       return Promise.reject(error);
//     }

//     originalRequest._retry = true;

//     // If another request is already refreshing the token,
//     // wait for that request to finish.
//     if (isRefreshing) {
//       return new Promise((resolve, reject) => {
//         failedQueue.push({
//           resolve: (token) => {
//             originalRequest.headers.Authorization = `Bearer ${token}`;
//             resolve(api(originalRequest));
//           },
//           reject,
//         });
//       });
//     }

//     isRefreshing = true;

//     const refreshToken = Cookies.get("refreshToken");

//     if (!refreshToken) {
//       isRefreshing = false;
//       forceLogout();
//       return Promise.reject(error);
//     }

//     try {
//       const response = await axios.post(
//         `${import.meta.env.VITE_SERVER_URL}/auth/refresh-token`,
//         { refreshToken },
//       );

//       const accessToken = response.data?.accessToken;

//       if (!accessToken) {
//         throw new Error("Access token not received");
//       }

//       // Save refreshed access token
//       Cookies.set("accessToken", accessToken);

//       // Update the socket authentication
//       socket.auth = {
//         token: accessToken,
//       };

//       // Reconnect socket with the new token
//       if (socket.connected) {
//         socket.disconnect();
//       }

//       socket.connect();

//       // Resolve all waiting API requests
//       processQueue(null, accessToken);

//       // Retry original request
//       originalRequest.headers.Authorization =
//         `Bearer ${accessToken}`;

//       return api(originalRequest);
//     } catch (refreshError: unknown) {
//       processQueue(refreshError, null);

//       const message = axios.isAxiosError(refreshError)
//         ? refreshError.response?.data?.message
//         : refreshError instanceof Error
//           ? refreshError.message
//           : "Session expired. Please login again.";

//       toast.error(
//         message || "Session expired. Please login again.",
//       );

//       forceLogout();

//       return Promise.reject(refreshError);
//     } finally {
//       isRefreshing = false;
//     }
//   },
// );


// export default api;



import axios, {
  type InternalAxiosRequestConfig,
} from "axios";

import { toast } from "sonner";
import Cookies from "js-cookie";

import { forceLogout } from "../services/helper/global.helper";
import socket from "../socket/socket";

const api = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL,
  withCredentials: true,
});

// Extend request config to track retries.
interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

// Prevent multiple simultaneous refresh requests.
let isRefreshing = false;

let failedQueue: {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}[] = [];

// Update authorization header.
const setAuthorizationHeader = (
  config: RetryableRequestConfig,
  token: string
) => {
  config.headers.set("Authorization", `Bearer ${token}`);
};

// Process queued requests after token refresh.
const processQueue = (
  error: unknown,
  token: string | null = null
) => {
  failedQueue.forEach((request) => {
    if (error) {
      request.reject(error);
    } else if (token) {
      request.resolve(token);
    } else {
      request.reject(new Error("Token refresh failed"));
    }
  });

  failedQueue = [];
};

// -----------------------------------
// REQUEST INTERCEPTOR
// -----------------------------------

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get("accessToken");

    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// -----------------------------------
// RESPONSE INTERCEPTOR
// -----------------------------------

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config as
      | RetryableRequestConfig
      | undefined;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    const status = error.response?.status;
    const requestUrl = originalRequest.url || "";

    // Authentication endpoints.
    const authEndpoints = [
      "/auth/login",
      "/auth/register",
      "/auth/verify-email",
      "/auth/resend-otp",
      "/auth/forgot-password",
      "/auth/reset-password",
      "/auth/refresh-token",
    ];

    const isAuthEndpoint = authEndpoints.some((endpoint) =>
      requestUrl.includes(endpoint)
    );

    // Only handle expired access token.
    if (
      status !== 401 ||
      isAuthEndpoint ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // Wait if another request is already refreshing the token.
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve: (token) => {
            setAuthorizationHeader(originalRequest, token);
            resolve(api(originalRequest));
          },
          reject,
        });
      });
    }

    isRefreshing = true;

    const refreshToken = Cookies.get("refreshToken");

    if (!refreshToken) {
      isRefreshing = false;
      processQueue(new Error("Refresh token not found"));
      forceLogout();

      return Promise.reject(error);
    }

    try {
      // Request a new access token.
      const response = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/auth/refresh-token`,
        { refreshToken },
        {
          withCredentials: true,
        }
      );

      const accessToken = response.data?.accessToken;

      if (!accessToken) {
        throw new Error("Access token not received");
      }

      // Save refreshed access token.
      Cookies.set("accessToken", accessToken);

      // Update Socket.IO authentication.
      socket.auth = {
        token: accessToken,
      };

      // Reconnect Socket.IO with the new token.
      socket.disconnect();
      socket.connect();

      // Resolve waiting API requests.
      processQueue(null, accessToken);

      // Retry original API request.
      setAuthorizationHeader(originalRequest, accessToken);

      return api(originalRequest);

    } catch (refreshError: unknown) {
      processQueue(refreshError);

      const message = axios.isAxiosError(refreshError)
        ? refreshError.response?.data?.message
        : refreshError instanceof Error
          ? refreshError.message
          : "Session expired. Please login again.";

      toast.error(
        message || "Session expired. Please login again."
      );

      forceLogout();

      return Promise.reject(refreshError);

    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
