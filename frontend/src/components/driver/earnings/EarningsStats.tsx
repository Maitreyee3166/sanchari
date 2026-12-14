
import { Box, Paper, Typography } from "@mui/material";
import {
  IndianRupee,
  Wallet,
  Clock,
  CarFront,
} from "lucide-react";
import { useAppSelector } from "../../../hooks/useRedux";

const EarningsStats = () => {
  const {
    summary,
    transactions,
  } = useAppSelector((state) => state.earnings);

  const stats = [
    {
      title: "Total Earnings",
      value: `₹${summary.totalEarnings.toLocaleString("en-IN")}`,
      subtitle: "Successfully paid",
      icon: <IndianRupee size={22} />,
      color: "#059669",
      bg: "#ecfdf5",
    },
    {
      title: "Paid Transactions",
      value: summary.completedTransactions,
      subtitle: "Successful payments",
      icon: <Wallet size={22} />,
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      title: "Pending Payments",
      value: `₹${summary.pendingEarnings.toLocaleString("en-IN")}`,
      subtitle: "Awaiting confirmation",
      icon: <Clock size={22} />,
      color: "#d97706",
      bg: "#fffbeb",
    },
    {
      title: "Completed Rides",
      value: new Set(
        transactions
          .filter((item) => item.paymentStatus === "paid")
          .map((item) => item.rideId)
      ).size,
      subtitle: "With successful payments",
      icon: <CarFront size={22} />,
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, 1fr)",
          md: "repeat(4, 1fr)",
        },
        gap: 2,
        mb: 4,
      }}
    >
      {stats.map((item) => (
        <Paper
          key={item.title}
          elevation={0}
          sx={{
            p: 2.2,
            border: "1px solid #e2e8f0",
            borderRadius: 3,
          }}
        >
          <Box
            sx={{
              width: 42,
              height: 42,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 2,
              bgcolor: item.bg,
              color: item.color,
              mb: 2,
            }}
          >
            {item.icon}
          </Box>

          <Typography
            sx={{
              fontSize: { xs: 17, sm: 23 },
              fontWeight: 800,
              color: "#0f172a",
              overflowWrap: "anywhere",
            }}
          >
            {item.value}
          </Typography>

          <Typography sx={{ fontSize: 12, color: "#64748b", mt: 0.5 }}>
            {item.title}
          </Typography>

          <Typography
            sx={{
              fontSize: 10,
              color: item.color,
              mt: 1,
              fontWeight: 600,
            }}
          >
            {item.subtitle}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
};

export default EarningsStats;
