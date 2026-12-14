
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { toast } from "sonner";

import {
  applyCoupon,
  removeCoupon,
  resetCouponPayment,
  createPaymentOrderThunk,
  verifyPaymentThunk,
  setPaymentProcessing,
} from "../../store/slice/payment.slice";

import {
  getMyScratchCardsThunk,
  resetScratchCardForNewCard,
  setReviewBookingId,
  setSelectedScratchCard,
} from "../../store/slice/scratchCard.slice";

import {

  openReviewDialog,
} from "../../store/slice/review.slice";

import { setBookingPaymentStatus } from "../../store/slice/booking.slice";
import { Cross } from "lucide-react";

// Load Razorpay checkout script
const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

const CouponPaymentDialog = () => {
  const dispatch = useAppDispatch();

  const {
    isCouponDialogOpen,
    availableCoupon,
    selectedCoupon,
    discountAmount,
    finalAmount,
    isCouponLoading,
    selectedBooking,
    isProcessing,
    isLoading,
    isVerifying,
  } = useAppSelector((state) => state.payment);

  if (!isCouponDialogOpen) return null;

  const payableAmount = Math.max(0, finalAmount - discountAmount);

  // Start Razorpay checkout
  const handleCouponPayment = async () => {
    if (
      !selectedBooking?.bookingId ||
      isProcessing ||
      isLoading ||
      isVerifying ||
      payableAmount <= 0
    ) {
      return;
    }

    try {
      dispatch(setPaymentProcessing(true));

      // 1. Load Razorpay
      const loaded = await loadRazorpayScript();

      if (!loaded || !window.Razorpay) {
        throw new Error("Razorpay failed to load.");
      }

      // 2. Create order with selected coupon ID
      const order = await dispatch(
        createPaymentOrderThunk({
          bookingId: selectedBooking.bookingId,
          couponId: selectedCoupon?._id || null,
        })
      ).unwrap();

      if (!order?.orderId || !order?.key || !order?.amount) {
        throw new Error("Invalid payment order response.");
      }

      // 3. Open Razorpay
      const options: any = {
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: "Sanchari",
        description: "Ride Payment",
        order_id: order.orderId,

        handler: async (response: any) => {
          try {
            // 4. Verify payment on backend
            const result = await dispatch(
              verifyPaymentThunk({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              })
            ).unwrap();

            if (
              !result.success ||
              result.paymentStatus !== "paid"
            ) {
              throw new Error("Payment verification was unsuccessful.");
            }

            // 5. Close coupon dialog after successful verification
            dispatch(resetCouponPayment());

            // 6. Update booking payment status
            dispatch(
              setBookingPaymentStatus({
                bookingId: result.bookingId,
              })
            );

            toast.success("Payment completed successfully!");

            // 7. Fetch scratch cards
            try {
              const scratchResult = await dispatch(
                getMyScratchCardsThunk()
              ).unwrap();

              const scratchCard =
                scratchResult.scratchCards?.find(
                  (card: any) =>
                    String(card.bookingId) ===
                    String(result.bookingId)
                );

              if (
                scratchCard &&
                scratchCard.status === "available"
              ) {
                dispatch(resetScratchCardForNewCard());

                dispatch(setReviewBookingId(result.bookingId));

                dispatch(
                  setSelectedScratchCard(scratchCard._id)
                );

                toast.success(
                  "Your reward scratch card is ready!"
                );
              } else {
                dispatch(openReviewDialog(result.bookingId));
              }
            } catch (error) {
              console.error("Scratch card fetch error:", error);

              toast.error("Unable to load your reward card.");

              dispatch(openReviewDialog(result.bookingId));
            }
          } catch (error: any) {
            console.error("Payment verification error:", error);

            toast.error(
              error?.message || "Payment verification failed."
            );
          } finally {
            dispatch(setPaymentProcessing(false));
          }
        },

        theme: {
          color: "#059669",
        },

        modal: {
          ondismiss: () => {
            dispatch(setPaymentProcessing(false));
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response: any) => {
        toast.error(
          response.error?.description || "Payment failed."
        );

        dispatch(setPaymentProcessing(false));
      });

      razorpay.open();
    } catch (error: any) {
      console.error("Payment error:", error);

      toast.error(
        error?.message || "Unable to start payment."
      );

      dispatch(setPaymentProcessing(false));
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h2 className="text-lg font-bold text-gray-900">
            Ride Payment
          </h2>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => dispatch(resetCouponPayment())}
            className="text-2xl text-gray-500 hover:text-gray-900 disabled:opacity-50"
          >
            <Cross />
          </button>
        </div>

        <div className="space-y-5 p-5">

          {/* Coupon section */}
          <div>
            <h3 className="mb-3 font-semibold text-gray-800">
              Apply Coupon
            </h3>

            {isCouponLoading ? (
              <p className="text-sm text-gray-500">
                Loading available coupon...
              </p>
            ) : availableCoupon ? (
              <div className="rounded-xl border-2 border-dashed border-emerald-400 bg-emerald-50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-emerald-800">
                      {availableCoupon.couponCode}
                    </p>

                    <p className="mt-1 text-sm text-gray-600">
                      Get ₹{availableCoupon.discountAmount} off
                    </p>
                  </div>

                  {selectedCoupon ? (
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => dispatch(removeCoupon())}
                      className="font-semibold text-red-600 disabled:opacity-50"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => dispatch(applyCoupon())}
                      className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                    >
                      Apply
                    </button>
                  )}
                </div>

                {selectedCoupon && (
                  <p className="mt-3 text-sm font-semibold text-emerald-700">
                    Coupon applied successfully!
                  </p>
                )}
              </div>
            ) : (
              <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
                No available coupons.
              </p>
            )}
          </div>

          {/* Price details */}
          <div className="rounded-xl border border-gray-200 p-4">
            <h3 className="mb-3 font-semibold text-gray-800">
              Price Details
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Ride fare</span>
                <span>₹{finalAmount}</span>
              </div>

              <div className="flex justify-between text-emerald-700">
                <span>Coupon discount</span>
                <span>- ₹{discountAmount}</span>
              </div>

              <div className="border-t pt-3">
                <div className="flex justify-between text-base font-bold text-gray-900">
                  <span>Total Payable</span>
                  <span>₹{payableAmount}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pay button */}
          <button
            type="button"
            onClick={handleCouponPayment}
            disabled={
              isCouponLoading ||
              isProcessing ||
              isLoading ||
              isVerifying ||
              payableAmount <= 0
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isProcessing || isLoading || isVerifying
              ? "Processing..."
              : `Pay ₹${payableAmount}`}
          </button>

          <p className="text-center text-xs text-gray-500">
            Secure payment powered by Razorpay
          </p>
        </div>
      </div>
    </div>
  );
};

export default CouponPaymentDialog;
