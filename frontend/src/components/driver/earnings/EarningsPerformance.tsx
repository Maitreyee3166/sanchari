
import { Box, Paper, Typography } from "@mui/material";
import { useAppSelector } from "../../../hooks/useRedux";

const EarningsPerformance = () => {
  const { summary, transactions } = useAppSelector(
    (state) => state.earnings
  );

  const paidRides = new Set(
    transactions
      .filter((item) => item.paymentStatus === "paid")
      .map((item) => item.rideId)
  ).size;

  const averagePerRide =
    paidRides > 0 ? summary.totalEarnings / paidRides : 0;

  const performance = [
    {
      title: "Average Earnings per Ride",
      value: `₹${averagePerRide.toFixed(2)}`,
    },
    {
      title: "Paid Transactions",
      value: summary.completedTransactions,
    },
    {
      title: "Pending Transactions",
      value: summary.pendingTransactions,
    },
    {
      title: "Total Transactions",
      value: summary.totalTransactions,
    },
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        border: "1px solid #e2e8f0",
        borderRadius: 3,
      }}
    >
      <Typography sx={{ fontWeight: 800, mb: 3 }}>
        Your Performance
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 2,
        }}
      >
        {performance.map((item) => (
          <Box
            key={item.title}
            sx={{
              bgcolor: "#f8fafc",
              borderRadius: 2,
              p: 2,
              minWidth: 0,
            }}
          >
            <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
              {item.title}
            </Typography>

            <Typography
              sx={{
                fontSize: 21,
                fontWeight: 800,
                color: "#0f172a",
                mt: 1,
                overflowWrap: "anywhere",
              }}
            >
              {item.value}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

export default EarningsPerformance;
