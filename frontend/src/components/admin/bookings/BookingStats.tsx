
import { Box, Paper, Stack, Typography } from "@mui/material";

import {
  ClipboardList,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const BookingStats = () => {
  const stats = useAppSelector(
    (state) => state.adminBooking.stats
  );

  const cards = [
    {
      title: "Total Bookings",
      value: stats.totalBookings,
      icon: <ClipboardList size={21} />,
      color: "#2563EB",
      bg: "#EFF6FF",
    },
    {
      title: "Confirmed Bookings",
      value: stats.confirmedBookings,
      icon: <CheckCircle size={21} />,
      color: "#059669",
      bg: "#ECFDF5",
    },
    {
      title: "Pending Bookings",
      value: stats.pendingBookings,
      icon: <Clock size={21} />,
      color: "#D97706",
      bg: "#FEF3C7",
    },
    {
      title: "Cancelled Bookings",
      value: stats.cancelledBookings,
      icon: <XCircle size={21} />,
      color: "#DC2626",
      bg: "#FEE2E2",
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          lg: "repeat(4, 1fr)",
        },
        gap: 2.5,
        mb: 3,
      }}
    >
      {cards.map((card) => (
        <Paper
          key={card.title}
          elevation={0}
          sx={{
            p: 2.5,
            border: "1px solid #E5E7EB",
            borderRadius: 3,
          }}
        >
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography sx={{ color: "#64748B", fontSize: 13 }}>
              {card.title}
            </Typography>

            <Box
              sx={{
                p: 1.2,
                borderRadius: 2,
                color: card.color,
                backgroundColor: card.bg,
                display: "flex",
              }}
            >
              {card.icon}
            </Box>
          </Stack>

          <Typography
            sx={{
              mt: 2,
              fontSize: 26,
              fontWeight: 700,
              color: "#111827",
            }}
          >
            {card.value.toLocaleString("en-IN")}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
};

export default BookingStats;
