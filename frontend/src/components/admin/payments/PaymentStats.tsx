
import { Box, Grid, Paper, Stack, Typography } from "@mui/material";

import {
  IndianRupee,
  CheckCircle,
  Clock,
  RefreshCcw,
} from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const PaymentStats = () => {
  const { stats } = useAppSelector(
    (state) => state.adminPayment
  );

  const cards = [
    {
      title: "Total Revenue",
      value: `₹${stats.totalRevenue.toLocaleString("en-IN")}`,
      subtitle: "From successful payments",
      icon: <IndianRupee size={21} />,
      color: "#059669",
      bg: "#ECFDF5",
    },
    {
      title: "Successful Payments",
      value: String(stats.successfulPayments),
      subtitle: "Completed transactions",
      icon: <CheckCircle size={21} />,
      color: "#059669",
      bg: "#ECFDF5",
    },
    {
      title: "Pending Payments",
      value: String(stats.pendingPayments),
      subtitle: "Awaiting confirmation",
      icon: <Clock size={21} />,
      color: "#D97706",
      bg: "#FEF3C7",
    },
    {
      title: "Total Refunds",
      value: `₹${stats.totalRefunds.toLocaleString("en-IN")}`,
      subtitle: "Refunded transaction amount",
      icon: <RefreshCcw size={21} />,
      color: "#7C3AED",
      bg: "#F3E8FF",
    },
  ];

  return (
    <Grid container spacing={2.5} sx={{ mb: 3 }}>
      {cards.map((card) => (
        <Grid
          key={card.title}
          size={{ xs: 12, sm: 6, lg: 3 }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              border: "1px solid #E5E7EB",
              borderRadius: 3,
              height: "100%",
            }}
          >
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontSize: 13, color: "#64748B" }}
              >
                {card.title}
              </Typography>

              <Box
                sx={{
                  p: 1.2,
                  borderRadius: 2,
                  bgcolor: card.bg,
                  color: card.color,
                  display: "flex",
                }}
              >
                {card.icon}
              </Box>
            </Stack>

            <Typography
              sx={{
                fontSize: 25,
                fontWeight: 700,
                color: "#111827",
                mt: 2,
              }}
            >
              {card.value}
            </Typography>

            <Typography
              sx={{
                fontSize: 11,
                color: "#94A3B8",
                mt: 1,
              }}
            >
              {card.subtitle}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

export default PaymentStats;
