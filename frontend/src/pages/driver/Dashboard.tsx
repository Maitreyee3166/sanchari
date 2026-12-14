import { useEffect } from "react";

import { Box, CircularProgress, Typography, Paper, Grid } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { getDriverDashboardThunk } from "../../store/slice/driverdashboard.slice";
import DriverProfile from "../../components/driver/dashboard/DriverProfile";
import DashboardStats from "../../components/driver/dashboard/DashboardStats";
import EarningsSummary from "../../components/driver/dashboard/EarningsSummary";
import DashboardQuickActions from "../../components/driver/dashboard/DashboardQuickActions";
import RidesHeader from "../../components/driver/dashboard/RideHeader";
import RidesTable from "../../components/driver/dashboard/RidesTable";

const Dashboard = () => {
  const dispatch = useAppDispatch();

  const { isLoading, error } = useAppSelector((state) => state.driverdashboard);

  // Fetch dashboard data
  useEffect(() => {
    dispatch(getDriverDashboardThunk());
  }, [dispatch]);

  return (
    <>
      {isLoading && (
        <Box
          sx={{
            minHeight: "70vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CircularProgress color="success" />
        </Box>
      )}

      {!isLoading && error && (
        <Box sx={{ p: 3 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              border: "1px solid #FECACA",
              borderRadius: 3,
            }}
          >
            <Typography color="error" sx={{ fontWeight: 600 }}>
              {error}
            </Typography>
          </Paper>
        </Box>
      )}

      {!isLoading && !error && (
        <Box
          sx={{
            minHeight: "100vh",
            backgroundColor: "#F8FAFC",
            p: { xs: 2, md: 3 },
            mt: 8,
          }}
        >
          {/* Driver Profile */}
          <Box sx={{ mb: 3 }}>
            <DriverProfile />
          </Box>

          {/* Statistics */}
          <Box sx={{ mb: 3 }}>
            <DashboardStats />
          </Box>

          {/* Earnings and Quick Actions */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid size={{ xs: 12, lg: 8 }}>
              <EarningsSummary />
            </Grid>

            <Grid size={{ xs: 12, lg: 4 }}>
              <DashboardQuickActions />
            </Grid>
          </Grid>

          {/* Upcoming Rides */}
          <Box>
            <RidesHeader />
            <RidesTable />
          </Box>
        </Box>
      )}
    </>
  );
};

export default Dashboard;
