import { useEffect } from "react";

import { Alert, Box, CircularProgress } from "@mui/material";

import EarningsStats from "../../components/driver/earnings/EarningsStats";
import EarningsWallet from "../../components/driver/earnings/EarningsWallet";
import EarningsChart from "../../components/driver/earnings/EarningsChart";
import EarningsBreakdown from "../../components/driver/earnings/EarningsBreakdown";
import EarningsPerformance from "../../components/driver/earnings/EarningsPerformance";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { getDriverEarningsThunk } from "../../store/slice/earnings.slice";
import RecentTransactions from "../../components/driver/earnings/RecentTransactions";

const Earnings = () => {
  const dispatch = useAppDispatch();

  const { isLoading, error } = useAppSelector((state) => state.earnings);

  useEffect(() => {
    dispatch(
      getDriverEarningsThunk({
        page: 1,
        limit: 5,
      }),
    );
  }, [dispatch]);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        mt: 10,
        pb: 4,
      }}
    >
      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Loading */}
      {isLoading && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 5,
          }}
        >
          <CircularProgress sx={{ color: "#059669" }} />
        </Box>
      )}

      {/* Earnings content */}
      {!isLoading && !error && (
        <>
          <EarningsStats />

          <EarningsWallet />

          <EarningsChart />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "1fr 1fr",
              },
              gap: 2.5,
              mb: 4,
            }}
          >
            <EarningsBreakdown />

            <EarningsPerformance />
          </Box>

          <RecentTransactions />
        </>
      )}
    </Box>
  );
};

export default Earnings;
