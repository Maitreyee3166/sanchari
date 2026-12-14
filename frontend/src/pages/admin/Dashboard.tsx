import { useEffect } from "react";

import { Box, Chip, Grid, Stack, Typography } from "@mui/material";

import { TrendingUp } from "lucide-react";

import { useAppDispatch } from "../../hooks/useRedux";

import { getAdminDashboardStatsThunk } from "../../store/slice/adminDashboard.slice";
import { getAdminBookingsThunk } from "../../store/slice/adminBooking.slice";

import RecentBookings from "../../components/admin/dashboard/RecentBookings";
import RideActivityChart from "../../components/admin/dashboard/RideActivityChart";
import DashboardQuickActions from "../../components/admin/dashboard/DashboardQuickActions";
import DashboardHeader from "../../components/admin/dashboard/DashboardHeader";

const AdminDashboard = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const fetchDashboardData = () => {
      dispatch(getAdminDashboardStatsThunk());

      dispatch(
        getAdminBookingsThunk({
          page: 1,
          limit: 5,
          search: "",
          status: "all",
          paymentStatus: "all",
        }),
      );
    };

    // Initial API calls
    fetchDashboardData();

    // Refresh every 30 seconds
    const interval = window.setInterval(fetchDashboardData, 30000);

    return () => window.clearInterval(interval);
  }, [dispatch]);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        mt: 8,
        p: {
          xs: 2,
          sm: 3,
          lg: 3.5,
        },
        bgcolor: "background.default",
      }}
    >
      <DashboardHeader />

      {/* Ride Activity and Quick Actions */}
      <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
        {/* Ride Activity Chart */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Box
            sx={{
              height: "100%",
              minHeight: 200,
              bgcolor: "background.paper",
              border: 1,
              borderColor: "divider",
              borderRadius: 3,
              p: {
                xs: 2,
                sm: 2.5,
              },
            }}
          >
            {/* Chart Header */}
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                gap: 1.5,
                mb: 2.5,
              }}
            >
              {/* Icon */}
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  bgcolor: "primary.light",
                  color: "primary.main",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <TrendingUp size={21} />
              </Box>

              {/* Heading */}
              <Box>
                <Typography variant="h6" color="text.primary">
                  Ride Activity
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Booking trends over time
                </Typography>
              </Box>

              {/* Last 7 Days */}
              <Chip
                label="Last 7 Days"
                size="small"
                sx={{
                  borderRadius: 2,
                  bgcolor: "primary.light",
                  px: 1,
                  py: 0.5,
                  color: "primary.main",
                  fontSize: 14,
                  fontWeight: 500,
                  ml: "auto",
                }}
              />
            </Stack>

            {/* Dynamic Chart */}
            <RideActivityChart />
          </Box>
        </Grid>

        {/* Quick Actions */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <DashboardQuickActions />
        </Grid>
      </Grid>

      {/* Recent Bookings */}
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12 }}>
          <RecentBookings />
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;