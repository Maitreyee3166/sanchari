import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  Coupon,
  PaymentDetails,
  PaymentState,
  VerifyPaymentPayload,
} from "../../types/interface/payment/payment.interface";
import {
  createPaymentOrder,
  getMyCoupons,
  verifyPayment,
} from "../../api/api-function/payment.function";

interface ApiError {
  message: string;
}

interface VerifyPaymentResponse {
  success: boolean;
  message: string;
  paymentStatus: "paid" | "processing" | "failed";
  bookingStatus: string;
  bookingId: string;
  amount: number;
  paidAt?: string;
  paymentId?: string;
}

interface CashPaymentResponse {
  success: boolean;
  message: string;
  payment: PaymentDetails;
}


interface CreatePaymentOrderPayload {
  bookingId: string;
  couponId?: string | null;
}

const initialState: PaymentState = {
  order: null,
  payment: null,
  isDialogOpen: false,
  isLoading: false,
  isVerifying: false,
  isError: null,
  isSuccess: false,
  selectedBooking: null,
  selectedMethod: "upi",
  isProcessing: false,
  paymentStatus: "pending",
  isCouponDialogOpen: false,
  availableCoupon: null,
  selectedCoupon: null,
  discountAmount: 0,
  finalAmount: 0,
  isCouponLoading: false,
};

// 1. Create Razorpay order
export const createPaymentOrderThunk = createAsyncThunk<
  any,
  CreatePaymentOrderPayload,
  { rejectValue: ApiError }
>(
  "payment/createOrder",
  async ({ bookingId, couponId }, { rejectWithValue }) => {
    try {
      const response = await createPaymentOrder(
        bookingId,
        couponId
      );

      console.log(
        "Response in createPaymentOrderThunk:",
        response
      );

      return response;
    } catch (error: any) {
      return rejectWithValue({
        message:
          error?.response?.data?.message ||
          error.message ||
          "Unable to create payment order.",
      });
    }
  }
);

// 2. Verify Razorpay payment
export const verifyPaymentThunk = createAsyncThunk<
  VerifyPaymentResponse,
  VerifyPaymentPayload,
  { rejectValue: ApiError }
>("payment/verify", async (paymentData, { rejectWithValue }) => {
  try {
    const response = await verifyPayment(paymentData);

    console.log("response in payment verify slice", response);

    return response.data;
  } catch (error: any) {
    return rejectWithValue({
      message: error.response?.data?.message,
    });
  }
});


export const getMyCouponsThunk = createAsyncThunk<
  Coupon[],
  void,
  { rejectValue: string }
>(
  "payment/getMyCoupons",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getMyCoupons();
      return response.coupons || [];
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Unable to fetch coupons."
      );
    }
  }
);


const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    openPaymentDialog: (
      state,
      action: PayloadAction<{
        bookingId: string;
        amount: number;
      }>,
    ) => {
      state.isDialogOpen = true;
      state.selectedBooking = action.payload;
    },

    closePaymentDialog: (state) => {
      state.isDialogOpen = false;
    },

    clearPaymentError: (state) => {
      state.isError = null;
    },

    clearPaymentState: (state) => {
      state.order = null;
      state.payment = null;
      state.isLoading = false;
      state.isVerifying = false;
      state.isError = null;
      state.isSuccess = false;
    },

    resetPaymentSuccess: (state) => {
      state.isSuccess = false;
    },
    setSelectedPaymentMethod: (
      state,
      action: PayloadAction<"upi" | "card" | "netbanking" | "cash">,
    ) => {
      state.selectedMethod = action.payload;
    },

    setPaymentProcessing: (state, action: PayloadAction<boolean>) => {
      state.isProcessing = action.payload;
    },

    resetPaymentDialog: (state) => {
      state.selectedMethod = "upi";
      state.isProcessing = false;
    },

    setSelectedBooking: (state, action) => {
      state.selectedBooking = action.payload;
    },

    openCouponDialog: (
  state,
  action: PayloadAction<{
    bookingId: string;
    amount: number;
  }>
) => {
  state.isCouponDialogOpen = true;
  state.selectedBooking = action.payload;
  state.finalAmount = action.payload.amount;

  state.availableCoupon = null;
  state.selectedCoupon = null;
  state.discountAmount = 0;
  state.isCouponLoading = false;
},

closeCouponDialog: (state) => {
  state.isCouponDialogOpen = false;
},

setAvailableCoupon: (
  state,
  action: PayloadAction<Coupon | null>,
) => {
  state.availableCoupon = action.payload;
},

applyCoupon: (state) => {
  if (!state.availableCoupon) return;

  state.selectedCoupon = state.availableCoupon;
  state.discountAmount = Math.min(
    state.availableCoupon.discountAmount,
    state.finalAmount,
  );
},

removeCoupon: (state) => {
  state.selectedCoupon = null;
  state.discountAmount = 0;
},

resetCouponPayment: (state) => {
  state.isCouponDialogOpen = false;
  state.availableCoupon = null;
  state.selectedCoupon = null;
  state.discountAmount = 0;
  state.finalAmount = 0;
  state.isCouponLoading = false;
},
  },

  extraReducers: (builder) => {
    builder

      // Create Razorpay order
      .addCase(createPaymentOrderThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
        state.isSuccess = false;
      })
      .addCase(createPaymentOrderThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.order = action.payload;
      })
      .addCase(createPaymentOrderThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload?.message || "Order creation failed.";
      })

      .addCase(verifyPaymentThunk.pending, (state) => {
        state.isVerifying = true;
        state.isError = null;
      })
      .addCase(verifyPaymentThunk.fulfilled, (state, action) => {
        console.log("verifyPaymentThunk fulfilled", action.payload);

        state.isVerifying = false;
        state.isSuccess =
          action.payload.success && action.payload.paymentStatus === "paid";

        state.paymentStatus = action.payload.paymentStatus === "paid"
  ? "paid"
  : "rejected";
      })
      .addCase(verifyPaymentThunk.rejected, (state, action) => {
        console.log("verifyPaymentThunk rejected", action.payload);

        state.isVerifying = false;
        state.paymentStatus = "rejected";
        state.isError =
          action.payload?.message ||
          action.error.message ||
          "Payment verification failed.";
      })

      .addCase(getMyCouponsThunk.pending, (state) => {
  state.isCouponLoading = true;
})
.addCase(getMyCouponsThunk.fulfilled, (state, action) => {
  state.isCouponLoading = false;

  // Display only one available coupon.
  state.availableCoupon =
    action.payload
      .filter((coupon) => coupon.status === "available")
      .sort((a, b) => b.discountAmount - a.discountAmount)[0] || null;
})
.addCase(getMyCouponsThunk.rejected, (state, action) => {
  state.isCouponLoading = false;
  state.availableCoupon = null;
});
  },
});

export const {
  openPaymentDialog,
  closePaymentDialog,
  setSelectedPaymentMethod,
  setPaymentProcessing,
  resetPaymentDialog,
  setSelectedBooking,
  openCouponDialog,
  closeCouponDialog,
  setAvailableCoupon,
  applyCoupon,
  removeCoupon,
  resetCouponPayment,
} = paymentSlice.actions;

export default paymentSlice.reducer;
