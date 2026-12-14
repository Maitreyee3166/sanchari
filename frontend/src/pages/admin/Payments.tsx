import { useEffect } from "react";

import {
  Alert,
  Box,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  getAdminPaymentsThunk,
} from "../../store/slice/adminPayment.slice";

import PaymentStats from "../../components/admin/payments/PaymentStats";
import PaymentMethods from "../../components/admin/payments/PaymentMethods";
import PaymentFilters from "../../components/admin/payments/PaymentFilters";
import PaymentsTable from "../../components/admin/payments/PaymentsTable";
import PaymentDetailsDialog from "../../components/admin/payments/PaymentDetailsDialog";

const Payments = () => {
  const dispatch = useAppDispatch();

  const {
    search,
    statusFilter,
    methodFilter,
    page,
    rowsPerPage,
    error,
  } = useAppSelector((state) => state.adminPayment);

  // Fetch payments whenever filters or pagination change
  useEffect(() => {
    dispatch(
      getAdminPaymentsThunk({
        page: page + 1,
        limit: rowsPerPage,
        search,
        status: statusFilter,
        method: methodFilter,
      })
    );
  }, [
    dispatch,
    page,
    rowsPerPage,
    search,
    statusFilter,
    methodFilter,
  ]);

  return (
    <Box
      sx={{
        p: { xs: 1.5, md: 3 },
        bgcolor: "#F8FAFC",
        minHeight: "100vh",
        mt: "45px",
      }}
    >

      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Statistics */}
      <PaymentStats />

      {/* Payment methods */}
      <PaymentMethods />

      {/* Search and filters */}
      <PaymentFilters />

      {/* Transaction history */}
      <PaymentsTable />

      {/* Payment details dialog */}
      <PaymentDetailsDialog />
    </Box>
  );
};

export default Payments;
