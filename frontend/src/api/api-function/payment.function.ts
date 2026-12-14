import { endpoint } from "../../services/helper/endpoint";
import type { AdminPaymentParams } from "../../types/interface/admin/payment.interface";
import type { VerifyPaymentPayload } from "../../types/interface/payment/payment.interface";
import api from "../api";

export const createPaymentOrder = async (
  bookingId: string,
  couponId?: string | null,
) => {
  try {
    const response = await api.post(
      `${endpoint.payment.user.orderCreate}/${bookingId}`,
      {
        couponId: couponId || null,
      },
    );

    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Unable to create payment order.",
    );
  }
};


export const verifyPayment = async (paymentData: VerifyPaymentPayload) => {
  try {
    const response = await api.post(
      `${endpoint.payment.user.paymentVerify}`,
      paymentData,
    );

    console.log("response in payment verify fns", response.data);
    return response;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Unable to create payment order.",
    );
  }
};

export const getMyCoupons = async () => {
  try {
    const response = await api.get(`${endpoint.payment.user.coupon}`);

    console.log("renponse in getMyCoupons fns", response.data);

    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Unable to create payment order.",
    );
  }
};

export const getDriverEarningsfns = async (params: {
  page: number;
  limit: number;
}) => {
  try {
    const response = await api.get(`${endpoint.payment.driver.earnings}`, {
      params,
    });

    console.log("response in getDriverEarningsThunk", response.data);
    

    return response.data;
  } catch (error: any) {
    return error.response?.data?.message || "Unable to fetch earnings";
  }
};

export const getAdminPaymentsfns = async (
  params: AdminPaymentParams
) => {
  try {
    const response = await api.get(`${endpoint.payment.admin}`, {
      params,
    });

    return response.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message ||
        "Unable to fetch admin payments"
    );
  }
};


// //  Get payment details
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
