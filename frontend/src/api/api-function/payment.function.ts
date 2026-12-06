import { endpoint } from "../../services/helper/endpoint";
import type { VerifyPaymentPayload } from "../../types/interface/payment/payment.interface";
import api from "../api";


export const createPaymentOrder = async (bookingId: string) => {
  try {
    const response = await api.post(
      `${endpoint.payment.user.orderCreate}/${bookingId}`
    );

    console.log("renponse in create payment order fns", response.data);
    

    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message ||
      "Unable to create payment order."
    );
  }
};


export const verifyPayment = async (paymentData: VerifyPaymentPayload) => {
    try {
      const response = await api.post(
       `${endpoint.payment.user.paymentVerify}`,
        paymentData
      );

      console.log("response in payment verify fns", response.data);
      return response;
    } catch (error: any) {
      throw new Error(
      error?.response?.data?.message ||
      "Unable to create payment order."
    );
    }
  }


// // 3. Create cash payment
// export const createCashPaymentThunk = createAsyncThunk<
//   CashPaymentResponse,
//   string,
//   { rejectValue: ApiError }
// >(
//   "payment/createCash",
//   async (bookingId, { rejectWithValue }) => {
//     try {
//       const response = await api.post(
//         `/api/payment/cash/create/${bookingId}`
//       );

//       return response.data;
//     } catch (error: any) {
//       return rejectWithValue({
//         message:
//           error.response?.data?.message ||
//           "Unable to select cash payment.",
//       });
//     }
//   }
// );

// // 4. Get payment details
// export const getPaymentDetailsThunk = createAsyncThunk<
//   PaymentDetails,
//   string,
//   { rejectValue: ApiError }
// >(
//   "payment/getDetails",
//   async (bookingId, { rejectWithValue }) => {
//     try {
//       const response = await api.get(
//         `/api/payment/booking/${bookingId}`
//       );

//       return response.data.payment;
//     } catch (error: any) {
//       return rejectWithValue({
//         message:
//           error.response?.data?.message ||
//           "Unable to fetch payment details.",
//       });
//     }
//   }
// );
