
import { Box, Paper, Stack, Typography } from "@mui/material";

import {
  CarFront,
  CheckCircle,
  Clock,
  XCircle,
  IndianRupee,
} from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const RideStats = () => {
  const stats = useAppSelector(
    (state) => state.adminRide.stats
  );

  const cards = [
    {
      title: "Total Rides",
      value: stats.totalRides,
      icon: <CarFront size={22} />,
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      title: "Completed Rides",
      value: stats.completedRides,
      icon: <CheckCircle size={22} />,
      color: "#059669",
      bg: "#ecfdf5",
    },
    {
      title: "Ongoing Rides",
      value: stats.ongoingRides,
      icon: <Clock size={22} />,
      color: "#0284c7",
      bg: "#f0f9ff",
    },
    {
      title: "Cancelled Rides",
      value: stats.cancelledRides,
      icon: <XCircle size={22} />,
      color: "#dc2626",
      bg: "#fef2f2",
    },
  ];

  return (
    <>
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
              border: "1px solid #e2e8f0",
              borderRadius: 3,
            }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Typography color="text.secondary" sx={{ fontSize: 14 }}>
                  {card.title}
                </Typography>

                <Typography variant="h4" sx={{ mt: 1 }}>
                  {card.value}
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: card.bg,
                  color: card.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {card.icon}
              </Box>
            </Stack>
          </Paper>
        ))}
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          mb: 3,
          border: "1px solid #e2e8f0",
          borderRadius: 3,
        }}
      >
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              bgcolor: "#ecfdf5",
              color: "#059669",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IndianRupee size={22} />
          </Box>

          <Box>
            <Typography color="text.secondary" sx={{ fontSize: 14 }}>
              Completed Rides Revenue
            </Typography>

            <Typography variant="h5">
              ₹{stats.totalRevenue.toLocaleString("en-IN")}
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </>
  );
};

export default RideStats;
