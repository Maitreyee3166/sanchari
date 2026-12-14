import { Box, Grid, Paper, Stack, Typography } from "@mui/material";
import { Wallet, CarFront, CalendarDays, Star } from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const DashboardStats = () => {
  const { dashboard } = useAppSelector((state) => state.driverdashboard);

  const stats = [
    {
      title: "Total Earnings",
      value: `₹${(dashboard?.totalEarnings || 0).toLocaleString("en-IN")}`,
      icon: Wallet,
      color: "#059669",
      bg: "#ECFDF5",
    },
    {
      title: "Completed Rides",
      value: String(dashboard?.completedRides || 0),
      icon: CarFront,
      color: "#2563EB",
      bg: "#EFF6FF",
    },
    {
      title: "Upcoming Rides",
      value: String(dashboard?.upcomingRides || 0),
      icon: CalendarDays,
      color: "#D97706",
      bg: "#FEF3C7",
    },
    {
      title: "Average Rating",
      value: (dashboard?.averageRating || 0).toFixed(1),
      icon: Star,
      color: "#7C3AED",
      bg: "#F3E8FF",
    },
  ];

  return (
    <Grid container spacing={2.5} sx={{ mb: 3 }}>
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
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
                sx={{ justifyContent: "space-between", alignItems: "center" }}
              >
                <Typography
                  sx={{ fontSize: 13, color: "#64748B", fontWeight: 500 }}
                >
                  {item.title}
                </Typography>

                <Box
                  sx={{
                    p: 1.2,
                    borderRadius: 2,
                    backgroundColor: item.bg,
                    color: item.color,
                    display: "flex",
                  }}
                >
                  <Icon size={21} />
                </Box>
              </Stack>

              <Typography
                sx={{
                  mt: 2,
                  fontSize: 27,
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {item.value}
              </Typography>
            </Paper>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default DashboardStats;