import { CreditCard, CheckCircle } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { isRideCompleted } from "../../services/helper/booking";

import {
  getMyCouponsThunk,
  openCouponDialog,
} from "../../store/slice/payment.slice";

import ScratchCard from "./ScratchCard";
import CouponPaymentDialog from "./CouponPaymentDialog";

declare global {
  interface Window {
    Razorpay?: new (options: any) => {
      open: () => void;
      on: (event: string, callback: (response: any) => void) => void;
    };
  }
}

// Load Razorpay checkout script
// const loadRazorpayScript = (): Promise<boolean> => {
//   return new Promise((resolve) => {
//     if (window.Razorpay) {
//       resolve(true);
//       return;
//     }

//     const script = document.createElement("script");

//     script.src = "https://checkout.razorpay.com/v1/checkout.js";
//     script.async = true;

//     script.onload = () => resolve(Boolean(window.Razorpay));
//     script.onerror = () => resolve(false);

//     document.body.appendChild(script);
//   });
// };


const BookingPayment = () => {
  const dispatch = useAppDispatch();

  const { currentBooking } = useAppSelector((state) => state.booking);

  const { isProcessing } = useAppSelector((state) => state.payment);

  // const { selectedScratchCardId } = useAppSelector(
  //   (state) => state.scratchCard,
  // );

  if (!currentBooking) return null;

  const rideCompleted = isRideCompleted(currentBooking);

  const handlePayNow = () => {
    if (!rideCompleted || isProcessing) return;

    dispatch(
      openCouponDialog({
        bookingId: String(currentBooking._id),
        amount: currentBooking.fare,
      }),
    );

    dispatch(getMyCouponsThunk());
  };

  return (
    <>
      {/* Scratch card - remains mounted after successful payment */}
      <ScratchCard />

      <CouponPaymentDialog />

      {/* Payment status / Pay button */}
      {currentBooking.paymentStatus === "paid" ? (
        <div className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 py-3 font-semibold text-emerald-700">
          <CheckCircle size={20} />
          Payment Successful
        </div>
      ) : (
        <button
          type="button"
          disabled={!rideCompleted || isProcessing}
          onClick={handlePayNow}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 font-semibold text-white shadow-md transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {!rideCompleted ? (
            "Waiting for Ride Completion"
          ) : isProcessing ? (
            "Processing..."
          ) : currentBooking.paymentStatus === "failed" ? (
            "Retry Payment"
          ) : (
            <>
              <CreditCard size={18} />
              Pay Now
            </>
          )}
        </button>
      )}
    </>
  );
};

export default BookingPayment;
