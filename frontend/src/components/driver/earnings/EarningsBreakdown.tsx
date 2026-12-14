
import { Box, Divider, Paper, Typography } from "@mui/material";
import { useAppSelector } from "../../../hooks/useRedux";

const EarningsBreakdown = () => {
  const { summary } = useAppSelector((state) => state.earnings);

  const items = [
    {
      title: "Successfully Paid",
      value: summary.totalEarnings,
      percent: summary.totalEarnings > 0 ? 100 : 0,
      color: "#059669",
    },
    {
      title: "Pending Payments",
      value: summary.pendingEarnings,
      percent:
        summary.totalEarnings + summary.pendingEarnings > 0
          ? (summary.pendingEarnings /
              (summary.totalEarnings + summary.pendingEarnings)) *
            100
          : 0,
      color: "#d97706",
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
        Earnings Breakdown
      </Typography>

      {items.map((item) => (
        <Box key={item.title} sx={{ mb: 2.5 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 1,
            }}
          >
            <Typography sx={{ fontSize: 13, color: "#475569" }}>
              {item.title}
            </Typography>

            <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
              ₹{item.value.toLocaleString("en-IN")}
            </Typography>
          </Box>

          <Box
            sx={{
              height: 8,
              bgcolor: "#f1f5f9",
              borderRadius: 5,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                width: `${item.percent}%`,
                height: "100%",
                bgcolor: item.color,
                borderRadius: 5,
              }}
            />
          </Box>
        </Box>
      ))}

      <Divider sx={{ my: 2 }} />

      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography sx={{ fontWeight: 700 }}>
          Total Confirmed Earnings
        </Typography>

        <Typography sx={{ fontWeight: 800, color: "#059669" }}>
          ₹{summary.totalEarnings.toLocaleString("en-IN")}
        </Typography>
      </Box>
    </Paper>
  );
};

export default EarningsBreakdown;
