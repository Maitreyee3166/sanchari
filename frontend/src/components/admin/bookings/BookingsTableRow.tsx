import {
  Avatar,
  Box,
  Chip,
  TableRow,
  TableCell,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";

import { Eye, Trash } from "lucide-react";

import type { BookingTableRowProps } from "../../../types/interface/admin/booking.interface";

const bookingStyles: Record<string, { color: string; bg: string }> = {
  confirmed: { color: "#2563EB", bg: "#EFF6FF" },
  pending: { color: "#D97706", bg: "#FEF3C7" },
  completed: { color: "#059669", bg: "#ECFDF5" },
  cancelled: { color: "#DC2626", bg: "#FEE2E2" },
};

const paymentStyles: Record<string, { color: string; bg: string }> = {
  paid: { color: "#059669", bg: "#ECFDF5" },
  pending: { color: "#D97706", bg: "#FEF3C7" },
  refunded: { color: "#7C3AED", bg: "#F3E8FF" },
  failed: { color: "#DC2626", bg: "#FEE2E2" },
  processing: { color: "#2563EB", bg: "#EFF6FF" },
};

const formatDate = (date?: string) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const BookingTableRow = ({ booking }: BookingTableRowProps) => {
  const bookingStatus = bookingStyles[booking.bookingStatus?.toLowerCase()] || {
    color: "#64748B",
    bg: "#F1F5F9",
  };

  const paymentStatus = paymentStyles[booking.paymentStatus?.toLowerCase()] || {
    color: "#64748B",
    bg: "#F1F5F9",
  };

  return (
    <TableRow
      hover
      sx={{
        "&:hover": {
          bgcolor: "#F8FAFC",
        },
      }}
    >
      {/* Booking ID */}
      <TableCell>
        <Typography
          sx={{
            fontSize: 12,
            fontWeight: 700,
            color: "#334155",
          }}
        >
          {booking.bookingIdText || booking._id}
        </Typography>
      </TableCell>

      {/* Passenger */}
      <TableCell>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Avatar
            sx={{
              width: 34,
              height: 34,
              bgcolor: "#DBEAFE",
              color: "#2563EB",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {booking.passenger?.name?.charAt(0)?.toUpperCase() || "U"}
          </Avatar>

          <Box>
            <Typography
              sx={{ fontSize: 12, fontWeight: 600, color: "#334155" }}
            >
              {booking.passenger?.name || "N/A"}
            </Typography>

            <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
              {booking.passenger?.email || "N/A"}
            </Typography>
          </Box>
        </Box>
      </TableCell>

      {/* Driver */}
      <TableCell>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Avatar
            sx={{
              width: 34,
              height: 34,
              bgcolor: "#D1FAE5",
              color: "#059669",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {booking.driver?.name?.charAt(0)?.toUpperCase() || "D"}
          </Avatar>

          <Box>
            <Typography
              sx={{ fontSize: 12, fontWeight: 600, color: "#334155" }}
            >
              {booking.driver?.name || "N/A"}
            </Typography>

            <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
              {booking.driver?.phone || "N/A"}
            </Typography>
          </Box>
        </Box>
      </TableCell>

      {/* Pickup */}
      <TableCell>
        <Typography
          sx={{
            fontSize: 12,
            color: "#475569",
            maxWidth: 150,
          }}
        >
          {booking.pickup || "N/A"}
        </Typography>
      </TableCell>

      {/* Destination */}
      <TableCell>
        <Typography
          sx={{
            fontSize: 12,
            color: "#475569",
            maxWidth: 150,
          }}
        >
          {booking.destination || "N/A"}
        </Typography>
      </TableCell>

      {/* Departure */}
      <TableCell>
        <Typography sx={{ fontSize: 12, fontWeight: 600, color: "#334155" }}>
          {formatDate(booking.departureTime)}
        </Typography>
      </TableCell>

      {/* Fare */}
      <TableCell>
        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 700,
            color: "#059669",
          }}
        >
          ₹{Number(booking.fare || 0).toLocaleString("en-IN")}
        </Typography>
      </TableCell>

      {/* Payment Status */}
      <TableCell>
        <Chip
          label={booking.paymentStatus || "Unknown"}
          size="small"
          sx={{
            fontSize: 10,
            fontWeight: 700,
            textTransform: "capitalize",
            color: paymentStatus.color,
            bgcolor: paymentStatus.bg,
            borderRadius: 1.5,
          }}
        />
      </TableCell>

      {/* Booking Status */}
      <TableCell>
        <Chip
          label={booking.bookingStatus || "Unknown"}
          size="small"
          sx={{
            fontSize: 10,
            fontWeight: 700,
            textTransform: "capitalize",
            color: bookingStatus.color,
            bgcolor: bookingStatus.bg,
            borderRadius: 1.5,
          }}
        />
      </TableCell>

      {/* Actions */}

      <TableCell
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          justifyContent: "center",
          mt: 4,
          mb: 6,
          
        }}
      >
        <Tooltip title="View Review">
          <IconButton
            size="small"
            sx={{ color: "primary.main" }}
            aria-label="View review"
          >
            <Eye size={18} />
          </IconButton>
        </Tooltip>

        <Tooltip title="Delete Review">
          <IconButton
            size="small"
            sx={{ color: "error.main" }}
            aria-label="Delete review"
          >
            <Trash size={18} />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
};

export default BookingTableRow;
