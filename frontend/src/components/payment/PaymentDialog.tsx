import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  Divider,
  IconButton,
  Paper,
  Radio,
  Typography,
} from "@mui/material";

import {
  X,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Landmark,
  Banknote,
  LockKeyhole,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import type { ReactNode } from "react";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  closePaymentDialog,
  resetPaymentDialog,
  setSelectedPaymentMethod,
  setPaymentProcessing,
  createPaymentOrderThunk,
  verifyPaymentThunk,
} from "../../store/slice/payment.slice";

import gpay from "../../assets/google-pay.png"
import phonepay from "../../assets/phonepe.jpeg"
import paytm from "../../assets/paytm.jpeg"

type PaymentMethod = "upi" | "card" | "netbanking" | "cash";

declare global {
  interface Window {
    Razorpay?: new (options: any) => {
      open: () => void;
      on: (event: string, callback: (response: any) => void) => void;
    };
  }
}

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

interface PaymentMethodOption {
  id: PaymentMethod;
  title: string;
  description: string;
  icon: ReactNode;
  options?: string[];
}

const paymentMethods: PaymentMethodOption[] = [
  {
    id: "upi",
    title: "UPI",
    description: "Pay using any UPI application",
    icon: <Smartphone size={21} />,
    options: ["Google Pay", "PhonePe", "Paytm", "Other UPI"],
  },
  {
    id: "card",
    title: "Credit / Debit Card",
    description: "Visa, Mastercard and RuPay",
    icon: <CreditCard size={21} />,
    options: ["Credit Card", "Debit Card"],
  },
  {
    id: "netbanking",
    title: "Net Banking",
    description: "Pay directly through your bank",
    icon: <Landmark size={21} />,
  },
  {
    id: "cash",
    title: "Cash",
    description: "Pay the driver directly",
    icon: <Banknote size={21} />,
  },
];

const PaymentDialog = () => {
  const dispatch = useAppDispatch();

  const {
    isDialogOpen,
    selectedBooking,
    isLoading,
    isVerifying,
    selectedMethod,
    isProcessing,
  } = useAppSelector((state) => state.payment);

  const amount = Number(selectedBooking?.amount ?? 0);

  const bookingId = selectedBooking?.bookingId ?? "";

  const closeDialog = () => {
    if (isProcessing || isVerifying) return;

    dispatch(closePaymentDialog());
    dispatch(resetPaymentDialog());
  };

  // ONLINE PAYMENT
  const handleOnlinePayment = async () => {
    if (!bookingId || amount <= 0) {
      toast.error("Invalid booking or payment amount.");
      return;
    }

    try {
      dispatch(setPaymentProcessing(true));

      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded || !window.Razorpay) {
        toast.error("Unable to load Razorpay. Please try again.");
        dispatch(setPaymentProcessing(false));
        return;
      }

      const order: any = await dispatch(
        createPaymentOrderThunk(bookingId),
      ).unwrap();

      console.log("Payment order response:", order);

      if (!order?.orderId || !order?.key) {
        throw new Error("Invalid payment order response.");
      }


const options = {
  key: order.key,
  amount: order.amount,
  currency: order.currency,
  order_id: order.orderId,

  name: "Sanchari",
  description: "Ride Booking Payment",

  hidden: {
    contact: true,
  },

  theme: {
    color: "#059669",
  },

  // Show all three payment methods
  method: {
    upi: true,
    card: true,
    netbanking: true,
  },

  handler: async (response: any) => {
    try {
      await dispatch(
        verifyPaymentThunk({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        }),
      ).unwrap();

      toast.success("Payment completed successfully!");

      dispatch(closePaymentDialog());
      dispatch(resetPaymentDialog());
    } catch (error: any) {
      toast.error(
        error?.message || "Payment verification failed.",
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

const razorpay = new window.Razorpay(options);

razorpay.on("payment.failed", (response: any) => {
  toast.error(
    response.error?.description || "Payment failed. Please try again.",
  );

  dispatch(setPaymentProcessing(false));
});

razorpay.open();

} catch (error: any) {
      toast.error(error?.message || "Unable to create payment order.");

      dispatch(setPaymentProcessing(false));
    }
  };

  // CASH PAYMENT
  const handleCashPayment = async () => {
    if (!bookingId) {
      toast.error("Booking ID is missing.");
      return;
    }

    try {
      dispatch(setPaymentProcessing(true));

      // await dispatch(
      //   createCashPaymentThunk(bookingId)
      // ).unwrap();

      toast.success("Cash payment selected. Please pay the driver.");

      dispatch(closePaymentDialog());
      dispatch(resetPaymentDialog());
    } catch (error: any) {
      toast.error(error?.message || "Unable to select cash payment.");
    } finally {
      dispatch(setPaymentProcessing(false));
    }
  };

  // CONTINUE BUTTON
  const handleContinue = async () => {
    if (selectedMethod === "cash") {
      await handleCashPayment();
    } else {
      await handleOnlinePayment();
    }
  };

  return (
    <Dialog
      open={Boolean(isDialogOpen)}
      onClose={closeDialog}
      fullWidth
      maxWidth="md"
      scroll="paper"
      sx={{
        overflow: "hidden",

        "& .MuiDialog-container": {
          alignItems: { xs: "flex-end", sm: "center" },
        },

        "& .MuiDialog-paper": {
          width: "100%",
          maxWidth: "900px",
          maxHeight: { xs: "94vh", sm: "90vh" },
          m: { xs: 0, sm: 2 },
          borderRadius: { xs: "20px 20px 0 0", sm: "18px" },
          overflow: "hidden",
          bgcolor: "#ffffff",
        },

        "& .MuiDialog-paper::-webkit-scrollbar": {
          display: "none",
        },
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          px: { xs: 2.5, sm: 3.5 },
          py: 2.5,
          borderBottom: "1px solid #eeeeee",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: 23,
              fontWeight: 750,
              color: "#171717",
            }}
          >
            Payment
          </Typography>

          <Typography
            sx={{
              fontSize: 13,
              color: "#777777",
              mt: 0.4,
            }}
          >
            Complete your ride payment
          </Typography>
        </Box>

        <IconButton
          onClick={closeDialog}
          disabled={isProcessing || isVerifying}
          sx={{
            bgcolor: "#f5f5f5",
            color: "#555555",
            "&:hover": { bgcolor: "#eeeeee" },
          }}
        >
          <X size={20} />
        </IconButton>
      </Box>

      <DialogContent
        sx={{
          p: { xs: 2, sm: 3 },
          bgcolor: "#fafafa",
          overflowY: "auto",
          overflowX: "hidden",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
        }}
      >
        {/* MAIN TWO COLUMN LAYOUT */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "minmax(0, 1.45fr) minmax(260px, 1fr)",
            },
            gap: 2.5,
            alignItems: "start",
          }}
        >
          {/* LEFT: PAYMENT METHODS */}
          <Box
            sx={{
              bgcolor: "#ffffff",
              border: "1px solid #eeeeee",
              borderRadius: 3,
              p: { xs: 2, sm: 2.5 },
            }}
          >
            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 700,
                color: "#171717",
                mb: 2,
              }}
            >
              Choose a payment method
            </Typography>

            {/* UPI */}
            <Box
              onClick={() => {
                if (!isProcessing && !isVerifying) {
                  dispatch(setSelectedPaymentMethod("upi"));
                }
              }}
              sx={{
                border:
                  selectedMethod === "upi"
                    ? "1px solid #18a875"
                    : "1px solid #e5e7eb",
                bgcolor: selectedMethod === "upi" ? "#f0fcf5" : "#ffffff",
                borderRadius: 3,
                p: 1.8,
                mb: 1.5,
                cursor: "pointer",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: "#18a875",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Radio
                    checked={selectedMethod === "upi"}
                    size="small"
                    sx={{
                      p: 0,
                      color: "#9ca3af",
                      "&.Mui-checked": { color: "#087b48" },
                    }}
                  />

                  <Typography sx={{ fontWeight: 700, fontSize: 15 }}>
                    UPI
                  </Typography>
                </Box>

                {selectedMethod === "upi" && (
                  <Chip
                    label="Selected"
                    size="small"
                    sx={{
                      bgcolor: "#d9f7e6",
                      color: "#087b48",
                      fontWeight: 600,
                      fontSize: 11,
                    }}
                  />
                )}
              </Box>

              <Typography
                sx={{
                  fontSize: 13,
                  color: "#64748b",
                  mb: 1.5,
                  ml: 3.5,
                }}
              >
                Pay using your preferred UPI app
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: 1,
                  ml: 3.5,
                }}
              >
                {["Google Pay", "PhonePe", "Paytm"].map((app) => (
                  <Box
                    key={app}
                    sx={{
                      bgcolor: "#ffffff",
                      border: "1px solid #e5e7eb",
                      borderRadius: 2,
                      py: 1.2,
                      px: 0.5,
                      textAlign: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#333333",
                      }}
                    >
                      {app === "Google Pay" ? (
                        <div className="flex justify-center items-center w-full">
  

  <img
    src={gpay}
    alt="Google Pay"
    className="h-4 w-auto object-contain"
  />
  </div>
) : app === "PhonePe" ? (
    <div className="flex justify-center items-center w-full">
  <img
    src={phonepay}
    alt="PhonePe"
    className="h-7 w-auto object-contain"
  />
  </div>
) : (
    <div className="flex justify-center items-center w-full">
  <img
    src={paytm}
    alt="Paytm"
    className="h-7 w-auto object-contain"
  />
  </div>
  
)}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 11,
                        color: "#555555",
                        mt: 0.5,
                      }}
                    >
                      {app}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Typography
                sx={{
                  fontSize: 11,
                  color: "#64748b",
                  mt: 1.5,
                  ml: 3.5,
                  lineHeight: 1.5,
                }}
              >
                Actual app availability depends on your device and Razorpay's
                supported checkout flow.
              </Typography>
            </Box>

            {/* CARD */}
            <Box
              onClick={() => {
                if (!isProcessing && !isVerifying) {
                  dispatch(setSelectedPaymentMethod("card"));
                }
              }}
              sx={{
                border:
                  selectedMethod === "card"
                    ? "1px solid #18a875"
                    : "1px solid #e5e7eb",
                bgcolor: selectedMethod === "card" ? "#f0fcf5" : "#ffffff",
                borderRadius: 3,
                p: 1.8,
                mb: 1.5,
                cursor: "pointer",
                "&:hover": { borderColor: "#18a875" },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Radio
                  checked={selectedMethod === "card"}
                  size="small"
                  sx={{
                    p: 0,
                    color: "#9ca3af",
                    "&.Mui-checked": { color: "#087b48" },
                  }}
                />

                <CreditCard size={18} color="#475569" />

                <Typography sx={{ fontSize: 15, fontWeight: 700 }}>
                  Credit / Debit Card
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontSize: 13,
                  color: "#64748b",
                  ml: 3.5,
                  mt: 0.8,
                }}
              >
                Visa, Mastercard and supported cards
              </Typography>
            </Box>

            {/* NET BANKING */}
            <Box
              onClick={() => {
                if (!isProcessing && !isVerifying) {
                  dispatch(setSelectedPaymentMethod("netbanking"));
                }
              }}
              sx={{
                border:
                  selectedMethod === "netbanking"
                    ? "1px solid #18a875"
                    : "1px solid #e5e7eb",
                bgcolor:
                  selectedMethod === "netbanking" ? "#f0fcf5" : "#ffffff",
                borderRadius: 3,
                p: 1.8,
                mb: 1.5,
                cursor: "pointer",
                "&:hover": { borderColor: "#18a875" },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Radio
                  checked={selectedMethod === "netbanking"}
                  size="small"
                  sx={{
                    p: 0,
                    color: "#9ca3af",
                    "&.Mui-checked": { color: "#087b48" },
                  }}
                />

                <Landmark size={18} color="#475569" />

                <Typography sx={{ fontSize: 15, fontWeight: 700 }}>
                  Net Banking
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontSize: 13,
                  color: "#64748b",
                  ml: 3.5,
                  mt: 0.8,
                }}
              >
                Choose your bank
              </Typography>
            </Box>

            {/* CASH */}
            <Box
              onClick={() => {
                if (!isProcessing && !isVerifying) {
                  dispatch(setSelectedPaymentMethod("cash"));
                }
              }}
              sx={{
                border:
                  selectedMethod === "cash"
                    ? "1px solid #18a875"
                    : "1px solid #e5e7eb",
                bgcolor: selectedMethod === "cash" ? "#f0fcf5" : "#ffffff",
                borderRadius: 3,
                p: 1.8,
                cursor: "pointer",
                "&:hover": { borderColor: "#18a875" },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Radio
                  checked={selectedMethod === "cash"}
                  size="small"
                  sx={{
                    p: 0,
                    color: "#9ca3af",
                    "&.Mui-checked": { color: "#087b48" },
                  }}
                />

                <Banknote size={18} color="#475569" />

                <Typography sx={{ fontSize: 15, fontWeight: 700 }}>
                  Cash Payment
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontSize: 13,
                  color: "#64748b",
                  ml: 3.5,
                  mt: 0.8,
                }}
              >
                Pay the driver directly
              </Typography>
            </Box>
          </Box>

          {/* RIGHT: ORDER SUMMARY */}
          <Box
            sx={{
              bgcolor: "#ffffff",
              border: "1px solid #eeeeee",
              borderRadius: 3,
              p: { xs: 2, sm: 2.5 },
              position: { sm: "sticky" },
              top: 0,
            }}
          >
            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 700,
                color: "#171717",
                mb: 2.5,
              }}
            >
              Order Summary
            </Typography>

            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <Typography sx={{ fontSize: 13, color: "#77808d" }}>
                Booking ID
              </Typography>

              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#333333",
                  maxWidth: "55%",
                  overflowWrap: "anywhere",
                  textAlign: "right",
                }}
              >
                {bookingId || "N/A"}
              </Typography>
            </Box>

            <Divider sx={{ borderColor: "#eeeeee", mb: 2 }} />

            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <Typography sx={{ fontSize: 13, color: "#77808d" }}>
                Ride fare
              </Typography>

              <Typography
                sx={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#171717",
                }}
              >
                ₹{amount.toLocaleString("en-IN")}
              </Typography>
            </Box>

            <Divider sx={{ borderColor: "#eeeeee", mb: 2 }} />

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 2.5,
              }}
            >
              <Typography
                sx={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#171717",
                }}
              >
                Total
              </Typography>

              <Typography
                sx={{
                  fontSize: 25,
                  fontWeight: 800,
                  color: "#087b48",
                }}
              >
                ₹{amount.toLocaleString("en-IN")}
              </Typography>
            </Box>

            {/* PAY BUTTON */}
            <Button
              fullWidth
              variant="contained"
              onClick={handleContinue}
              disabled={
                !bookingId ||
                amount <= 0 ||
                isLoading ||
                isProcessing ||
                isVerifying
              }
              sx={{
                py: 1.6,
                borderRadius: 2.5,
                bgcolor: "#079b70",
                color: "#ffffff",
                textTransform: "none",
                fontSize: 15,
                fontWeight: 700,
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#087b48",
                  boxShadow: "none",
                },
                "&.Mui-disabled": {
                  bgcolor: "#a7cfc0",
                  color: "#ffffff",
                },
              }}
            >
              {isProcessing || isLoading || isVerifying ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <CircularProgress size={19} color="inherit" />
                  {isVerifying ? "Verifying..." : "Processing..."}
                </Box>
              ) : selectedMethod === "cash" ? (
                `Continue · ₹${amount.toLocaleString("en-IN")}`
              ) : (
                `Pay Now · ₹${amount.toLocaleString("en-IN")}`
              )}
            </Button>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.7,
                mt: 2,
              }}
            >
              <ShieldCheck size={16} color="#64748b" />

              <Typography
                sx={{
                  fontSize: 12,
                  color: "#77808d",
                }}
              >
                Secure payment powered by Razorpay
              </Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentDialog;
