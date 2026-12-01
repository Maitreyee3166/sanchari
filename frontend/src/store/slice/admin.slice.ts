import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type {
  ApplicationApprovePayload,
} from "../../types/interface/user/user.interface";

import {
  adminDriverApprovefns,
  deleteUserfns,
  getAdminAppliedUserListfns,
  getAdminDriverListfns,
  getAdminUserListfns,
  statusUpdateUserfns,
} from "../../api/api-function/admin.function";
import type { DriverApplicationResponse, DriverApplicationReviewResponse, getDriverResponse, getUserResponse, userStatusUpdateResponse } from "../../types/interface/admin/adminSliceResponse.interface";
import type { ApiErrorResponse } from "../../types/interface/global.interface";
import type { AdminState } from "../../types/interface/admin/admin.interface";

const initialState: AdminState = {
  isLoading: false,
  isError: null,
  adminUsers: [],
  adminDrivers: [],
  dialog: {
    userDialog: false,
    isLoading: false,
    isError: null,
  },
  pagination: {
    totalUsers: 0,
    totalPages: 0,
    page: 1,
    limit: 5,
  },
  isApplicationDialogOpen: false,
  selectedDriver: null,
  rejectionReason: "",
};

export const getAdminUsersThunk = createAsyncThunk<
getUserResponse,
{ page: number; limit: number },
{ rejectValue: ApiErrorResponse }
>(
  "admin/user-list",
  async (params: { page: number; limit: number }, { rejectWithValue }) => {
    const response = await getAdminUserListfns(params);
    console.log("response in user slice", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

export const getAdminDriversThunk = createAsyncThunk<
getDriverResponse,
{page: number; limit: number},
{ rejectValue: ApiErrorResponse }
>(
  "admin/driver-list",
  async (params: { page: number; limit: number }, { rejectWithValue }) => {
    const response = await getAdminDriverListfns(params);
    console.log("response in admin slice", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

export const getUserStatusThunk = createAsyncThunk<
userStatusUpdateResponse,
string,
{ rejectValue: ApiErrorResponse }
>(
  "admin/user-status",
  async (id: string, { rejectWithValue }) => {
    const response = await statusUpdateUserfns(id);
    console.log("response in admin slice", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

export const deleteUserThunk = createAsyncThunk(
  "admin/user-delete",
  async (id: string, { rejectWithValue }) => {
    const response = await deleteUserfns(id);
    console.log("response in admin slice", response);
    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

export const getDriverApplicationByIdThunk = createAsyncThunk<
DriverApplicationResponse,
string,
{ rejectValue: ApiErrorResponse }
>(
  "admin/getDriverApplicationById",
  async (userId: string, { rejectWithValue }) => {
    const response = await getAdminAppliedUserListfns(userId);

    console.log("response in getDriverApplicationByIdThunk", response);

    if (response.success) {
      return response;
    } else {
      return rejectWithValue(response);
    }
  },
);

export const reviewDriverApplicationThunk = createAsyncThunk<
DriverApplicationReviewResponse,
{ userId: string } & ApplicationApprovePayload,
{ rejectValue: ApiErrorResponse }
>(
  "admin/reviewDriverApplication",
  async (
    { userId, ...payload }: { userId: string } & ApplicationApprovePayload,
    { rejectWithValue },
  ) => {
    const response = await adminDriverApprovefns(userId, payload);

    if (response?.success) {
      return response;
    }

    return rejectWithValue(response);
  },
);

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    setPrev: (state) => {
      state.pagination.page = state.pagination.page - 1;
    },
    setNext: (state) => {
      state.pagination.page = state.pagination.page + 1;
    },
    setLimit: (state, action) => {
      state.pagination.limit = action.payload;
    },

    handleOpenApplicationDialog: (state, action) => {
      state.selectedDriver = action.payload;
      state.isApplicationDialogOpen = true;
      state.rejectionReason = "";
    },

    handleCloseApplicationDialog: (state) => {
      state.isApplicationDialogOpen = false;
      state.selectedDriver = null;
      state.rejectionReason = "";
    },

    handleRejectionReason: (state, action) => {
      state.rejectionReason = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAdminUsersThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getAdminUsersThunk.fulfilled, (state, action) => {
        console.log("getAdminCategoriesThunk function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.adminUsers = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(getAdminUsersThunk.rejected, (state, action) => {
        console.log("getAdminUserThunk function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      })

      .addCase(getAdminDriversThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getAdminDriversThunk.fulfilled, (state, action) => {
        console.log("getAdminDriverThunk function fulfilled", action);
        state.isLoading = false;
        state.isError = null;
        state.adminDrivers = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(getAdminDriversThunk.rejected, (state, action) => {
        console.log("getAdminCategoriesThunk function reject", action);
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      })

      .addCase(getUserStatusThunk.fulfilled, (state, action) => {
        const response = action.payload.data;

        const userId = response._id;
        const isActive = response.isActive;

        if (!userId || typeof isActive !== "boolean") return;

        // Update normal users
        state.adminUsers = state.adminUsers.map((user) =>
          user._id === userId ? { ...user, isActive } : user,
        );

        console.log(state.adminUsers);

        // Update admin drivers
        state.adminDrivers = state.adminDrivers.map((driver) =>
          driver._id === userId ? { ...driver, isActive } : driver,
        );
      })

      .addCase(getDriverApplicationByIdThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
        state.isApplicationDialogOpen = true;
        state.selectedDriver = null;
      })

      .addCase(getDriverApplicationByIdThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedDriver = action.payload.data;
      })

      .addCase(getDriverApplicationByIdThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload?.message as string;
      })

      .addCase(reviewDriverApplicationThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(reviewDriverApplicationThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = null;

        const application = action.payload.data;
        const user = application.user;
        const userId = application.userId;

        state.adminDrivers = state.adminDrivers.map((driver) =>
          driver._id === userId
            ? {
                ...driver,
                ...user,
                application: {
                  ...driver.application,
                  ...application,
                },
              }
            : driver,
        );

        state.isApplicationDialogOpen = false;
        state.selectedDriver = null;
      })

      .addCase(reviewDriverApplicationThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action?.payload?.message as string;
      });
  },
});

export const {
  setLimit,
  setNext,
  setPrev,
  handleOpenApplicationDialog,
  handleCloseApplicationDialog,
  handleRejectionReason,
} = adminSlice.actions;
export default adminSlice.reducer;
