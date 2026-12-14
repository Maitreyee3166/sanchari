import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  createReviewPayload,
  GetDriverReviewsResponse,
  ReviewState,
} from "../../types/interface/review/review.interface";
import { createReviewfns, getAdminReviewsFns, getDriverAllReviewfns } from "../../api/api-function/review.function";
import type { AdminReviewParams, AdminReviewsResponse } from "../../types/interface/admin/review.interface";
import type { RootState } from "../../types/type/redux.type";

// const initialState: ReviewState = {
//   reviews: [],
//   isLoading: false,
//   isError: null,
//   isSuccess: false,

//   averageRating: 0,
//   totalReviews: 0,

//    bookingId: null,
//   rating: 0,
//   comment: "",
//   isOpen: false,
  
// };


const initialState: ReviewState = {
  // Review dialog
  bookingId: null,
  rating: 0,
  comment: "",
  isOpen: false,

  // Create review
  reviews: [],
  isLoading: false,
  isError: null,
  isSuccess: false,

  // Driver reviews dashboard
  averageRating: 0,
  totalReviews: 0,
  positiveReviews: 0,
  positivePercentage: 0,
  ratingBreakdown: [],

  search: "",
  ratingFilter: "all",

  isFetchingReviews: false,
  fetchReviewsError: null,

  adminReviews: [],

adminReviewStats: {
  totalReviews: 0,
  averageRating: 0,
  positiveReviews: 0,
  ratingBreakdown: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  },
},

adminReviewPagination: {
  currentPage: 1,
  totalPages: 0,
  totalReviews: 0,
  limit: 5,
  hasNextPage: false,
  hasPrevPage: false,
},

adminReviewSearch: "",
adminReviewRatingFilter: "all",
adminReviewPage: 0,
adminReviewRowsPerPage: 5,

isFetchingAdminReviews: false,
adminReviewsError: null,
};

export const createReviewThunk = createAsyncThunk<
  any,
  createReviewPayload,
  { rejectValue: string }
>(
  "review/createReview",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await createReviewfns(payload);

      if (!response?.success) {
        return rejectWithValue(
          response?.message || "Failed to submit review"
        );
      }

      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.message || "Something went wrong"
      );
    }
  }
);


// --------------------------------------
// GET DRIVER REVIEWS THUNK
// --------------------------------------

export const getDriverReviewsThunk = createAsyncThunk<
  GetDriverReviewsResponse,
  string,
  { rejectValue: string }
>(
  "review/getDriverReviews",
  async (driverId, { rejectWithValue }) => {
    try {
      const response = await getDriverAllReviewfns(driverId);

      console.log("getDriverReviewsThunk response", response.data);
      

      if (!response?.success) {
        return rejectWithValue(
          response?.message || "Failed to fetch reviews"
        );
      }

      return response;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to fetch reviews"
      );
    }
  }
);


export const getAdminReviewsThunk = createAsyncThunk<
  AdminReviewsResponse,
  AdminReviewParams,
  { rejectValue: string }
>(
  "review/getAdminReviews",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAdminReviewsFns(params);

      console.log("response in getAdminReviewsThunk", response);
      
      if (!response?.success) {
        return rejectWithValue(
          response?.message || "Failed to fetch admin reviews"
        );
      }

      return response;
    } catch (error: any) {
      return rejectWithValue(
        error?.message || "Unable to fetch admin reviews"
      );
    }
  }
);


export const selectFilteredDriverReviews = (state: RootState) => {
  const { reviews, search, ratingFilter } = state.review;

  return reviews.filter((review) => {
    const reviewerName = review.reviewerId?.name?.toLowerCase() || "";
    const comment = review.comment?.toLowerCase() || "";

    const matchesSearch =
      reviewerName.includes(search.toLowerCase()) ||
      comment.includes(search.toLowerCase());

    const matchesRating =
      ratingFilter === "all" ||
      review.rating === Number(ratingFilter);

    return matchesSearch && matchesRating;
  });
};

const reviewSlice = createSlice({
  name: "review",
  initialState,

  reducers: {
    // Open review dialog
    openReviewDialog: (
      state,
      action: PayloadAction<string>
    ) => {
      state.isOpen = true;
      state.bookingId = action.payload;
      state.rating = 0;
      state.comment = "";
      state.isError = null;
      state.isSuccess = false;
    },

    // Close / Skip review
    closeReviewDialog: (state) => {
      state.isOpen = false;
    },

    // Select stars
    setReviewRating: (
      state,
      action: PayloadAction<number>
    ) => {
      state.rating = action.payload;
    },

    // Update comment
    setReviewComment: (
      state,
      action: PayloadAction<string>
    ) => {
      state.comment = action.payload;
    },

    // Search driver reviews
    setReviewSearch: (
      state,
      action: PayloadAction<string>
    ) => {
      state.search = action.payload;
    },

    // Filter by rating
    setReviewRatingFilter: (
      state,
      action: PayloadAction<string>
    ) => {
      state.ratingFilter = action.payload;
    },

    // Reset search and filter
    resetReviewFilters: (state) => {
      state.search = "";
      state.ratingFilter = "all";
    },

    // Reset review dialog
    resetReviewState: (state) => {
      state.bookingId = null;
      state.rating = 0;
      state.comment = "";
      state.isOpen = false;
      state.isLoading = false;
      state.isError = null;
      state.isSuccess = false;
    },

    // Admin review search
setAdminReviewSearch: (
  state,
  action: PayloadAction<string>
) => {
  state.adminReviewSearch = action.payload;
  state.adminReviewPage = 0;
},

// Admin review rating filter
setAdminReviewRatingFilter: (
  state,
  action: PayloadAction<string>
) => {
  state.adminReviewRatingFilter = action.payload;
  state.adminReviewPage = 0;
},

// Admin review pagination
setAdminReviewPage: (
  state,
  action: PayloadAction<number>
) => {
  state.adminReviewPage = action.payload;
},

setAdminReviewRowsPerPage: (
  state,
  action: PayloadAction<number>
) => {
  state.adminReviewRowsPerPage = action.payload;
  state.adminReviewPage = 0;
},

// Reset admin review filters
resetAdminReviewFilters: (state) => {
  state.adminReviewSearch = "";
  state.adminReviewRatingFilter = "all";
  state.adminReviewPage = 0;
},
  },

  extraReducers: (builder) => {
    builder
      .addCase(createReviewThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
        state.isSuccess = false;
      })

      .addCase(createReviewThunk.fulfilled, (state) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isOpen = false;
      })

      .addCase(createReviewThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload || "Failed to submit review";
      })

       // Get driver reviews
      .addCase(getDriverReviewsThunk.pending, (state) => {
        state.isFetchingReviews = true;
        state.fetchReviewsError = null;
      })

      .addCase(getDriverReviewsThunk.fulfilled, (state, action) => {
  state.isFetchingReviews = false;
  state.fetchReviewsError = null;

  // Reviews
  state.reviews = action.payload.data ?? [];

  // Statistics
  state.averageRating = action.payload.stats?.averageRating ?? 0;
  state.totalReviews = action.payload.stats?.totalReviews ?? 0;
  state.positiveReviews = action.payload.stats?.positiveReviews ?? 0;
  state.positivePercentage =
    action.payload.stats?.positivePercentage ?? 0;

  // Rating breakdown
  state.ratingBreakdown =
    action.payload.stats?.ratingBreakdown ?? [];
})
      .addCase(
        getDriverReviewsThunk.rejected,
        (state, action) => {
          state.isFetchingReviews = false;
          state.fetchReviewsError =
            action.payload || "Unable to fetch reviews";
        }
      )

      .addCase(getAdminReviewsThunk.pending, (state) => {
  state.isFetchingAdminReviews = true;
  state.adminReviewsError = null;
})

.addCase(
  getAdminReviewsThunk.fulfilled,
  (state, action) => {
    state.isFetchingAdminReviews = false;

    state.adminReviews = action.payload.reviews;
    state.adminReviewStats = action.payload.stats;
    state.adminReviewPagination = action.payload.pagination;
  }
)

.addCase(
  getAdminReviewsThunk.rejected,
  (state, action) => {
    state.isFetchingAdminReviews = false;
    state.adminReviewsError =
      action.payload || "Unable to fetch admin reviews";
  }
);
  },
});


export const {
  openReviewDialog,
  closeReviewDialog,
  setReviewRating,
  setReviewComment,
  resetReviewState,
  setReviewSearch,
  setReviewRatingFilter,
  resetReviewFilters,

  setAdminReviewSearch,
  setAdminReviewRatingFilter,
  setAdminReviewPage,
  setAdminReviewRowsPerPage,
  resetAdminReviewFilters,
} = reviewSlice.actions;

export default reviewSlice.reducer;
