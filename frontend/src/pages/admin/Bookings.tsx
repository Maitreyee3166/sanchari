import { useEffect } from "react";

import {
  Alert,
  Box,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  getAdminBookingsThunk,
} from "../../store/slice/adminBooking.slice";

import BookingStats from "../../components/admin/bookings/BookingStats";
import BookingFilters from "../../components/admin/bookings/BookingFilters";
import BookingsTable from "../../components/admin/bookings/BookingsTable";

const Bookings = () => {
  const dispatch = useAppDispatch();

  const {
    page,
    rowsPerPage,
    search,
    statusFilter,
    paymentFilter,
    error,
  } = useAppSelector((state) => state.adminBooking);

  useEffect(() => {
    dispatch(
      getAdminBookingsThunk({
        page: page + 1,
        limit: rowsPerPage,
        search,
        status: statusFilter,
        paymentStatus: paymentFilter,
      })
    );
  }, [
    dispatch,
    page,
    rowsPerPage,
    search,
    statusFilter,
    paymentFilter,
  ]);

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        backgroundColor: "#F8FAFC",
        minHeight: "100vh",
        mt: "45px",
      }}
    >
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <BookingStats />

      <Box
        sx={{
          p: 2,
          mb: 2.5,
          backgroundColor: "#fff",
          border: "1px solid #E5E7EB",
          borderRadius: 3,
        }}
      >
        <BookingFilters />
      </Box>

      <BookingsTable />

    </Box>
  );
};

export default Bookings;
