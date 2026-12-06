import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  PaymentDetails,
  PaymentState,
  VerifyPaymentPayload,
} from "../../types/interface/payment/payment.interface";
import { createPaymentOrder, verifyPayment } from "../../api/api-function/payment.function";


interface ApiError {
  message: string;
}

interface VerifyPaymentResponse {
  success: boolean;
  message: string;
  payment?: PaymentDetails;
}

interface CashPaymentResponse {
  success: boolean;
  message: string;
  payment: PaymentDetails;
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
};

// 1. Create Razorpay order
export const createPaymentOrderThunk = createAsyncThunk(
  // <
  //   PaymentOrderResponse,
  //   string,
  //   { rejectValue: ApiError }
  // >
  "payment/createOrder",
  async (bookingId: string, { rejectWithValue }) => {
    try {
      const response = await createPaymentOrder(bookingId);
      console.log("response in createPaymentOrderThunk", response);

      return response;
    } catch (error: any) {
      return rejectWithValue({
        message:
          error.response?.data?.message || "Unable to create payment order.",
      });
    }
  },
);

// 2. Verify Razorpay payment
export const verifyPaymentThunk = createAsyncThunk<
  VerifyPaymentResponse,
  VerifyPaymentPayload,
  { rejectValue: ApiError }
>(
  "payment/verify",
  async (paymentData, { rejectWithValue }) => {
    try {
      const response = await verifyPayment(paymentData);

      console.log("response in payment verify slice", response);
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue({
        message:
          error.response?.data?.message 
          
      });
    }
  }
)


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
        state.isVerifying = false;
        state.isError = null;
      })
      .addCase(verifyPaymentThunk.fulfilled, (state, action) => {
        console.log("verifyPaymentThunk fulfilled", action.payload)
        state.isVerifying = false;
        state.isSuccess = action.payload.success;
        if (action.payload.payment) {
          state.payment = action.payload.payment;
        }
      })
      .addCase(verifyPaymentThunk.rejected, (state, action) => {
        console.log("verifyPaymentThunk reject", action.payload)
        state.isVerifying = false;
        state.isError = action.payload?.message as string;
      })
  },
});

export const {
  openPaymentDialog,
  closePaymentDialog,
  setSelectedPaymentMethod,
  setPaymentProcessing,
  resetPaymentDialog,
  setSelectedBooking
} = paymentSlice.actions;

export default paymentSlice.reducer;
