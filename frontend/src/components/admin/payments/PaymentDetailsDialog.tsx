
import {
  Box,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import { X } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  closePaymentDetails,
} from "../../../store/slice/adminPayment.slice";

const statusStyles: Record<
  string,
  { color: string; bg: string }
> = {
  paid: { color: "#059669", bg: "#ECFDF5" },
  pending: { color: "#D97706", bg: "#FEF3C7" },
  processing: { color: "#2563EB", bg: "#DBEAFE" },
  failed: { color: "#DC2626", bg: "#FEE2E2" },
  refunded: { color: "#7C3AED", bg: "#F3E8FF" },
};

const PaymentDetailsDialog = () => {
  const dispatch = useAppDispatch();

  const { payments, selectedPaymentId } = useAppSelector(
    (state) => state.adminPayment
  );

  const selectedPayment =
    payments.find(
      (payment) => payment._id === selectedPaymentId
    ) || null;

  const handleClose = () => {
    dispatch(closePaymentDetails());
  };

  const details = selectedPayment
    ? [
        ["Transaction ID", selectedPayment.transactionId],
        ["Booking ID", selectedPayment.bookingIdText || selectedPayment.bookingId],
        ["Passenger", selectedPayment.passenger?.name || "Unknown"],
        ["Passenger Email", selectedPayment.passenger?.email || "N/A"],
        ["Driver", selectedPayment.driver?.name || "Unknown"],
        ["Payment Method", selectedPayment.paymentMethod],
        ["Razorpay Order ID", selectedPayment.razorpayOrderId || "N/A"],
        ["Razorpay Payment ID", selectedPayment.razorpayPaymentId || "N/A"],
        [
          "Transaction Date",
          new Date(selectedPayment.createdAt).toLocaleString("en-IN"),
        ],
        [
          "Paid At",
          selectedPayment.paidAt
            ? new Date(selectedPayment.paidAt).toLocaleString("en-IN")
            : "Not paid",
        ],
      ]
    : [];

  const statusStyle = selectedPayment
    ? statusStyles[selectedPayment.paymentStatus]
    : statusStyles.pending;

  return (
    <Dialog
      open={Boolean(selectedPaymentId)}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
    >
      {selectedPayment && (
        <>
          <DialogTitle>
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography sx={{ fontSize: 18, fontWeight: 700 }}>
                  Payment Details
                </Typography>

                <Typography
                  sx={{ fontSize: 12, color: "#94A3B8" }}
                >
                  {selectedPayment.transactionId}
                </Typography>
              </Box>

              <IconButton onClick={handleClose}>
                <X size={19} />
              </IconButton>
            </Stack>
          </DialogTitle>

          <Divider />

          <DialogContent>
            <Stack spacing={2.5}>
              {/* Amount and status */}
              <Box sx={{ textAlign: "center", py: 1 }}>
                <Typography
                  sx={{ fontSize: 12, color: "#64748B" }}
                >
                  Transaction Amount
                </Typography>

                <Typography
                  sx={{
                    fontSize: 32,
                    fontWeight: 700,
                    color: "#111827",
                  }}
                >
                  ₹{selectedPayment.amount.toLocaleString("en-IN")}
                </Typography>

                <Chip
                  label={selectedPayment.paymentStatus.toUpperCase()}
                  size="small"
                  sx={{
                    mt: 1,
                    color: statusStyle.color,
                    bgcolor: statusStyle.bg,
                    fontWeight: 600,
                  }}
                />
              </Box>

              <Divider />

              {/* Details */}
              {details.map(([label, value]) => (
                <Stack
                  key={label}
                  direction="row"
                  spacing={2}
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#64748B",
                      flexShrink: 0,
                    }}
                  >
                    {label}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#334155",
                      textAlign: "right",
                      wordBreak: "break-word",
                    }}
                  >
                    {value}
                  </Typography>
                </Stack>
              ))}

              {/* Route */}
              {selectedPayment.ride && (
                <>
                  <Divider />

                  <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
                    Ride Information
                  </Typography>

                  <Box>
                    <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                      Pickup
                    </Typography>

                    <Typography sx={{ fontSize: 13 }}>
                      {selectedPayment.ride.pickupLocation?.address || "N/A"}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                      Drop
                    </Typography>

                    <Typography sx={{ fontSize: 13 }}>
                      {selectedPayment.ride.dropLocation?.address || "N/A"}
                    </Typography>
                  </Box>
                </>
              )}
            </Stack>
          </DialogContent>
        </>
      )}
    </Dialog>
  );
};

export default PaymentDetailsDialog;
