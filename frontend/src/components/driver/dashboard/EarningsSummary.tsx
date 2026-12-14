import { Box, Chip, Paper, Stack, Typography } from "@mui/material";
import { ArrowUpRight } from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const EarningsSummary = () => {
  const { dashboard, weeklyEarnings } = useAppSelector(
    (state) => state.driverdashboard,
  );

  const chartDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));

    const dateKey = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    const earning = weeklyEarnings.find((item) => item._id === dateKey);

    return {
      day: date.toLocaleDateString("en-IN", { weekday: "short" }),
      value: earning?.earnings || 0,
    };
  });

  const maxEarning = Math.max(...chartDays.map((item) => item.value), 1);

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        height: "100%",
        border: "1px solid #E5E7EB",
        borderRadius: 3,
      }}
    >
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <Box>
          <Typography sx={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>
            Earnings Summary
          </Typography>

          <Typography sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5 }}>
            Your income overview
          </Typography>
        </Box>

        <Chip
          label="Last 7 Days"
          size="small"
          sx={{ bgcolor: "#ECFDF5", color: "#059669", fontWeight: 600 }}
        />
      </Stack>

      <Box sx={{ mt: 3 }}>
        <Typography sx={{ fontSize: 12, color: "#64748B" }}>
          Total earnings
        </Typography>

        <Typography
          sx={{
            fontSize: 32,
            fontWeight: 700,
            color: "#111827",
            mt: 0.5,
          }}
        >
          ₹{(dashboard?.totalEarnings || 0).toLocaleString("en-IN")}
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", mt: 1 }}
        >
          <ArrowUpRight size={16} color="#059669" />

          <Typography sx={{ fontSize: 12, color: "#059669", fontWeight: 600 }}>
            Weekly earnings
          </Typography>
        </Stack>
      </Box>

      <Box sx={{ mt: 4 }}>
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "flex-end",
            height: 135,
            gap: 1,
          }}
        >
          {chartDays.map((item, index) => (
            <Box
              key={`${item.day}-${index}`}
              sx={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 1,
                height: "100%",
                justifyContent: "flex-end",
              }}
            >
              <Box
                title={`₹${item.value}`}
                sx={{
                  width: "100%",
                  maxWidth: 45,
                  height: `${(item.value / maxEarning) * 100}%`,
                  minHeight: item.value > 0 ? 4 : 0,
                  borderRadius: "6px 6px 0 0",
                  backgroundColor: index === 6 ? "#047857" : "#A7F3D0",
                }}
              />

              <Typography sx={{ fontSize: 10, color: "#94A3B8" }}>
                {item.day}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Paper>
  );
};

export default EarningsSummary;