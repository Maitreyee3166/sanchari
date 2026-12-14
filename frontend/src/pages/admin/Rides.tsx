import { useEffect } from "react";

import {
  Alert,
  Box,
  Stack,
  Typography,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  getAdminRidesThunk,
} from "../../store/slice/adminRide.slice";

import RideStats from "../../components/admin/rides/RideStats";
import RideFilters from "../../components/admin/rides/RideFilters";
import RidesTable from "../../components/admin/rides/RidesTable";
import RideDetailsDialog from "../../components/admin/rides/RideDetailsDialog";

const Rides = () => {
  const dispatch = useAppDispatch();

  const {
    page,
    rowsPerPage,
    search,
    statusFilter,
    error,
  } = useAppSelector((state) => state.adminRide);

  useEffect(() => {
    dispatch(
      getAdminRidesThunk({
        page: page + 1,
        limit: rowsPerPage,
        search,
        status: statusFilter,
      })
    );
  }, [
    dispatch,
    page,
    rowsPerPage,
    search,
    statusFilter,
  ]);

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        bgcolor: "#f8fafc",
        minHeight: "100vh",
        mt: "45px",
      }}
    >
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <RideStats />

      <Box
        sx={{
          p: 2.5,
          mb: 2,
          bgcolor: "#fff",
          border: "1px solid #e2e8f0",
          borderRadius: 3,
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          sx={{
            alignItems: { md: "center" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h6">
              All Rides
            </Typography>

            <Typography color="text.secondary" sx={{ fontSize: 13 }}>
              View passenger bookings, drivers and ride details.
            </Typography>
          </Box>

          <RideFilters />
        </Stack>
      </Box>

      <RidesTable />

      <RideDetailsDialog />
    </Box>
  );
};

export default Rides;
