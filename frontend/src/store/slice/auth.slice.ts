import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AuthState } from "../../types/interface/auth.interface";
import Cookie from "js-cookie";
import type { SignupPayload } from "../../types/interface/signup.interface";
import {
  becomeDriverfns,
  forgotPasswordfns,
  loginfns,
  logoutfns,
  registerfns,
  resendotpfns,
  resetPasswordfns,
  verifyEmailfns,
} from "../../api/api-function/auth.function";
import type {
  LoginPayload,
  LoginResponse,
} from "../../types/interface/login.interface";
import type { VerifyEmailPayload } from "../../types/interface/verify-email.interface";
import type { ForgotPasswordPayload } from "../../types/interface/forgot-password.interface";
import type { ResetPasswordPayload } from "../../types/interface/reset-password.interface";
import type { DriverApplicationPayload } from "../../types/interface/driverInput.interface";
import type {
  ApiErrorResponse,
  ApiResponse,
} from "../../types/interface/global.interface";
import {
  registerSocketListeners,
  removeSocketListeners,
} from "../../socket/socketListeners";
import socket from "../../socket/socket";

const refreshToken = Cookie.get("refreshToken");
const role = Cookie.get("role");
const user = Cookie.get("user");

const initialState: AuthState = {
  authDialog: false,
  driverDialog: false,
  authMode: "LOGIN",
  isLoading: false,
  isError: null,
  showPassword: false,
  verifyEmail: undefined,
  isAuthenticate: !!refreshToken,
  role: role ?? null,
  user: user ? JSON.parse(user as string) : null,
  isProfileMenuOpen: false,
  imageUrl: null,
  licenseImageUrl: null,
  vehicleImageUrl: null,
};

export const registerUserThunk = createAsyncThunk<
  ApiResponse,
  SignupPayload,
  { rejectValue: ApiErrorResponse }
>("auth/register", async (payload: SignupPayload, { rejectWithValue }) => {
  console.log("data coming in authSlice", payload);
  const response = await registerfns(payload);
  console.log("response in auth slice", response);
  if (response.success) {
    return response;
  } else {
    return rejectWithValue(response);
  }
});

export const verifyEmailUserThunk = createAsyncThunk<
  ApiResponse,
  VerifyEmailPayload,
  { rejectValue: ApiErrorResponse }
>(
  "auth/verify-email",
  async (payload: VerifyEmailPayload, { rejectWithValue }) => {
    console.log("data coming in authSlice - verifyEmailUserThunk", payload);
    const response = await verifyEmailfns(payload);
    console.log("response in auth slice - verifyEmailUserThunk", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

export const resendOtpUserThunk = createAsyncThunk<
  ApiResponse,
  string | undefined,
  { rejectValue: ApiErrorResponse }
>(
  "auth/resend-otp",
  async (payload: string | undefined, { rejectWithValue }) => {
    console.log("data coming in authSlice", payload);
    const response = await resendotpfns(payload);
    console.log("response in auth slice", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

export const forgotPassUserThunk = createAsyncThunk<
  ApiResponse,
  ForgotPasswordPayload,
  { rejectValue: ApiErrorResponse }
>(
  "auth/forgot-pass",
  async (payload: ForgotPasswordPayload, { rejectWithValue }) => {
    console.log("data coming in authSlice", payload);
    const response = await forgotPasswordfns(payload);
    console.log("response in auth slice", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

export const resetPasswordUserThunk = createAsyncThunk<
  ApiResponse,
  ResetPasswordPayload,
  { rejectValue: ApiErrorResponse }
>(
  "auth/reset-pass",
  async (payload: ResetPasswordPayload, { rejectWithValue }) => {
    console.log("data coming in authSlice", payload);
    const response = await resetPasswordfns(payload);
    console.log("response in auth slice", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

// export const loginUserThunk = createAsyncThunk<
//   LoginResponse,
//   LoginPayload,
//   { rejectValue: ApiErrorResponse }
// >("auth/login", async (payload, { dispatch, rejectWithValue }) => {
//   console.log("data coming in authSlice", payload);

//   const response = await loginfns(payload);

//   console.log("response in auth slice", response);

//   if (response?.success) {
//     // Register notification listeners
//     registerSocketListeners(dispatch);

//     // Connect socket after successful login
//     socket.connect();

//     return response;
//   }

//   return rejectWithValue(response);
// });


// export const loginUserThunk = createAsyncThunk<
//   LoginResponse,
//   LoginPayload,
//   { rejectValue: ApiErrorResponse }
// >(
//   "auth/login",
//   async (payload, { dispatch, rejectWithValue }) => {
//     try {
//       const response = await loginfns(payload);

//       if (response?.success) {
//         registerSocketListeners(dispatch);

//         if (!socket.connected) {
//           socket.connect();
//         }

//         return response;
//       }

//       return rejectWithValue(response);
//     } catch (error: any) {
//       return rejectWithValue(error.response?.data);
//     }
//   }
// );




export const loginUserThunk = createAsyncThunk<
  LoginResponse,
  LoginPayload,
  { rejectValue: ApiErrorResponse }
>(
  "auth/login",
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const response = await loginfns(payload);

      if (!response?.success) {
        return rejectWithValue(response);
      }

      // 1. Get access token saved by loginfns.
      const accessToken = Cookie.get("accessToken");

      if (!accessToken) {
        return rejectWithValue({
          success: false,
          message: "Access token not found.",
        } as ApiErrorResponse);
      }

      // 2. Set Socket.IO authentication token.
      socket.auth = {
        token: accessToken,
      };

      // 3. Register notification listeners.
      registerSocketListeners(dispatch);

      // 4. Reconnect using the authenticated token.
      if (socket.connected) {
        socket.disconnect();
      }

      socket.connect();

      return response;

    } catch (error: unknown) {
      return rejectWithValue({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Login failed.",
      } as ApiErrorResponse);
    }
  }
);


export const logoutUserThunk = createAsyncThunk<
  ApiResponse,
  string,
  { rejectValue: ApiErrorResponse }
>(
  "auth/logout",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await logoutfns(payload);

      if (!response?.success) {
        return rejectWithValue(response);
      }

      // 1. Remove notification listeners.
      removeSocketListeners();

      // 2. Disconnect Socket.IO.
      socket.disconnect();

      return response;

    } catch (error: unknown) {
      return rejectWithValue({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Logout failed.",
      } as ApiErrorResponse);
    }
  }
);

export const becomeDriverThunk = createAsyncThunk<
  ApiResponse,
  DriverApplicationPayload,
  { rejectValue: ApiErrorResponse }
>(
  "auth/become-driver",
  async (payload: DriverApplicationPayload, { rejectWithValue }) => {
    console.log("data coming in authSlice", payload);
    const response = await becomeDriverfns(payload);
    console.log("response in auth slice", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    handleOpenAuthDialog: (state) => {
      state.authDialog = true;
    },
    handleCloseAuthDialog: (state) => {
      state.authDialog = false;
    },
    // handleAuthModeChange: (state, action) => {
    //   console.log("auth mode payload", action);

    //   state.authMode = action.payload;
    // },

    handleAuthModeChange: (state, action) => {
  state.authMode = action.payload;
  state.authDialog = true;
},

    setVerificationEmail: (state, action) => {
      state.verifyEmail = action.payload;
    },

    togglePasswordVisibility: (state) => {
      state.showPassword = !state.showPassword;
    },

    handleOpenDriverDialog: (state) => {
      state.driverDialog = true;
    },

    handleCloseDriverDialog: (state) => {
      state.driverDialog = false;
    },

    toggleProfileMenu: (state) => {
      state.isProfileMenuOpen = !state.isProfileMenuOpen;
    },

    closeProfileMenu: (state) => {
      state.isProfileMenuOpen = false;
    },

    setImageUrl: (state, action) => {
      state.imageUrl = action.payload;
    },

    setLicenseImageUrl: (state, action) => {
      state.licenseImageUrl = action.payload;
    },

    setVehicleImageUrl: (state, action) => {
      state.vehicleImageUrl = action.payload;
    },

    clearDriverImages: (state) => {
      state.licenseImageUrl = "";
      state.vehicleImageUrl = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(registerUserThunk.fulfilled, (state, action) => {
        console.log("Register function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.authMode = "VERIFY_EMAIL";
      })
      .addCase(registerUserThunk.rejected, (state, action) => {
        console.log("Register function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      })

      .addCase(verifyEmailUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(verifyEmailUserThunk.fulfilled, (state, action) => {
        console.log("verifyEmail function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.authMode = "LOGIN";
      })
      .addCase(verifyEmailUserThunk.rejected, (state, action) => {
        console.log("verifyEmailUser reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
        // state.isError = action.error.message as string;
      })

      .addCase(resendOtpUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(resendOtpUserThunk.fulfilled, (state, action) => {
        console.log("resendOtp function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
      })
      .addCase(resendOtpUserThunk.rejected, (state, action) => {
        console.log("resendOtp function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
        // state.isError = action.error.message as string;
      })

      .addCase(loginUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(loginUserThunk.fulfilled, (state, action) => {
        console.log("Login function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.authMode = "LOGIN";
        state.authDialog = false;
        state.isAuthenticate = true;
        state.user = action.payload.user;
        state.role = action.payload.user.role;
      })
      .addCase(loginUserThunk.rejected, (state, action) => {
        console.log("Login function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
        // state.isError = action.error.message as string;
      })

      .addCase(forgotPassUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(forgotPassUserThunk.fulfilled, (state, action) => {
        console.log("forgotPassUser function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.authMode = "RESET_PASS";
      })
      .addCase(forgotPassUserThunk.rejected, (state, action) => {
        console.log("forgotPass function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
        // state.isError = action.error.message as string;
      })

      .addCase(resetPasswordUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(resetPasswordUserThunk.fulfilled, (state, action) => {
        console.log("resetPassword function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.authMode = "LOGIN";
      })
      .addCase(resetPasswordUserThunk.rejected, (state, action) => {
        console.log("resetPassword function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
        // state.isError = action.error.message as string;
      })

      .addCase(logoutUserThunk.fulfilled, (state, action) => {
        console.log("logout function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.isAuthenticate = false;
        state.user = null;
        state.role = null;
      })

      .addCase(becomeDriverThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(becomeDriverThunk.fulfilled, (state, action) => {
        console.log("becomeDriverThunk function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.driverDialog = false;
      })
      .addCase(becomeDriverThunk.rejected, (state, action) => {
        console.log("forgotPass function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
        // state.isError = action.error.message as string;
      });
  },
});
export const {
  handleOpenAuthDialog,
  handleCloseAuthDialog,
  handleAuthModeChange,
  setVerificationEmail,
  togglePasswordVisibility,
  toggleProfileMenu,
  closeProfileMenu,
  handleOpenDriverDialog,
  handleCloseDriverDialog,
  setImageUrl,
  setLicenseImageUrl,
  setVehicleImageUrl,
  clearDriverImages,
} = authSlice.actions;

export default authSlice.reducer;
