export interface PaymentOrderResponse {
  success: boolean;
  message: string;
  key: string;
  orderId: string;
  amount: number;
  currency: string;
  bookingId: string;
}

export interface VerifyPaymentPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface PaymentDetails {
  _id: string;
  bookingId: string;
  rideId: string;
  passengerId: string;
  driverId: string;
  amount: number;
  currency: string;
  paymentMethod: "online" | "cash";
  paymentStatus: "pending" | "processing" | "paid" | "failed" | "refunded";
  razorpayOrderId?: string | null;
  razorpayPaymentId?: string | null;
  paidAt?: string | null;
  rideStatus?: string;
}

export interface Coupon {
  _id: string;
  couponCode: string;
  coinsToRedeem: number;
  discountAmount: number;
  status: "available" | "used" | "expired";
}

export interface PaymentState {
  order: PaymentOrderResponse | null;
  payment: PaymentDetails | null;
  isDialogOpen: boolean;
  isLoading: boolean;
  isVerifying: boolean;
  isError: string | null;
  isSuccess: boolean;
  selectedBooking: {
    bookingId: string;
    amount: number;
  } | null;

  selectedMethod: "upi" | "card" | "netbanking" | "cash";
  isProcessing: boolean;
  paymentStatus: "idle" | "pending" | "paid" | "rejected";

  isCouponDialogOpen: boolean;
  availableCoupon: Coupon | null;
  selectedCoupon: Coupon | null;
  discountAmount: number;
  finalAmount: number;
  isCouponLoading: boolean;
}

export interface VerifyPaymentPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}


export interface ApiError {
  message: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  message: string;
  paymentStatus: "paid" | "processing" | "failed";
  bookingStatus: string;
  bookingId: string;
  amount: number;
  paidAt?: string;
  paymentId?: string;
}

export interface CreatePaymentOrderPayload {
  bookingId: string;
  couponId?: string | null;
}