import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import {
  createPaymentOrderThunk,
  verifyPaymentThunk,
  setPaymentProcessing,
} from "../../store/slice/payment.slice";

import { toast } from "sonner";
import { CircularProgress } from "@mui/material";

// Razorpay TypeScript declaration
declare global {
  interface Window {
    Razorpay?: new (options: any) => {
      open: () => void;
      on: (event: string, callback: (response: any) => void) => void;
    };
  }
}

// Load Razorpay Checkout script
const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]',
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => {
        resolve(Boolean(window.Razorpay));
      });

      existingScript.addEventListener("error", () => {
        resolve(false);
      });

      return;
    }

    const script = document.createElement("script");

    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

interface PayNowButtonProps {
  bookingId: string;
  amount: number;
}

const PayNow = () => {
  const dispatch = useAppDispatch();

  const { isProcessing, isVerifying, selectedBooking } = useAppSelector(
    (state) => state.payment,
  );

  const bookingId = selectedBooking?.bookingId ?? "";
  const amount = Number(selectedBooking?.amount ?? 0);

  const handlePayNow = async () => {
    if (!bookingId) {
      toast.error("Booking ID is missing.");
      return;
    }

    if (!amount || amount <= 0) {
      toast.error("Invalid payment amount.");
      return;
    }

    if (isProcessing || isVerifying) return;

    dispatch(setPaymentProcessing(true));

    try {
      // 1. Load Razorpay Checkout
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded || !window.Razorpay) {
        throw new Error("Unable to load Razorpay. Please try again.");
      }

      // 2. Create payment order on your backend
      const response: any = await dispatch(
        createPaymentOrderThunk(bookingId),
      ).unwrap();

      // Support common Axios/backend response wrappers
      const order = response?.data?.data ?? response?.data ?? response;

      if (!order?.orderId || !order?.key) {
        console.error("Invalid Razorpay order response:", response);

        throw new Error(
          "Invalid payment order response. Please check your API response.",
        );
      }

      // 3. Configure Razorpay Standard Checkout
      const options = {
        key: order.key,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "Sanchari",
        description: "Ride Booking Payment",
        order_id: order.orderId,

        notes: {
          bookingId,
        },

        theme: {
          color: "#059669",
        },

        // Razorpay handles the available payment methods.
        // Actual availability depends on your merchant account.

        handler: async (paymentResponse: any) => {
          try {
            // 4. Verify payment signature on backend
            await dispatch(
              verifyPaymentThunk({
                razorpay_order_id: paymentResponse.razorpay_order_id,

                razorpay_payment_id: paymentResponse.razorpay_payment_id,

                razorpay_signature: paymentResponse.razorpay_signature,
              }),
            ).unwrap();

            toast.success("Payment completed successfully!");

            // Refresh booking/payment data here if needed.
          } catch (error: any) {
            toast.error(
              error?.message ||
                "Payment verification failed. Please contact support if money was deducted.",
            );
          } finally {
            dispatch(setPaymentProcessing(false));
          }
        },

        modal: {
          ondismiss: () => {
            dispatch(setPaymentProcessing(false));
          },
        },
      };

      // 5. Open Razorpay popup
      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (failure: any) => {
        toast.error(
          failure?.error?.description || "Payment failed. Please try again.",
        );

        dispatch(setPaymentProcessing(false));
      });

      razorpay.open();
    } catch (error: any) {
      console.error("Payment error:", error);

      toast.error(error?.message || "Unable to start payment.");

      dispatch(setPaymentProcessing(false));
    }
  };

  return (
    <></>
    // <button
    //   type="button"
    //   onClick={handlePayNow}
    //   disabled={isProcessing || isVerifying}
    //   className="px-7 py-3 rounded-xl bg-emerald-600 text-white
    //              font-semibold shadow-md hover:bg-emerald-700
    //              active:scale-95 transition-all duration-200
    //              disabled:bg-gray-400 disabled:cursor-not-allowed
    //              flex items-center justify-center gap-2"
    // >
    //   {isProcessing || isVerifying ? (
    //     <>
    //       <CircularProgress size={18} color="inherit" />
    //       Processing...
    //     </>
    //   ) : (
    //     `Pay Now · ₹${amount.toLocaleString("en-IN")}`
    //   )}
    // </button>
  );
};

export default PayNow;
