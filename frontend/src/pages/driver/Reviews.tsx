import { useEffect } from "react";

import { Box, Card, CircularProgress, Typography } from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { getDriverReviewsThunk } from "../../store/slice/review.slice";

import PassengerFeedback from "../../components/driver/review/PassengerFeedback";
import RatingOverview from "../../components/driver/review/RatingOverview";

const Reviews = () => {
  const dispatch = useAppDispatch();

  const driverId = useAppSelector((state) => state.auth.user?.id);

  const { isFetchingReviews, fetchReviewsError } = useAppSelector(
    (state) => state.review,
  );

  useEffect(() => {
    if (driverId) {
      dispatch(getDriverReviewsThunk(driverId));
    }
  }, [dispatch, driverId]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f1f5f9",
        mt: "45px",
        p: { xs: 2, sm: 3, md: 4 },
      }}
    >
      {/* Loading */}
      {isFetchingReviews && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 8,
          }}
        >
          <CircularProgress sx={{ color: "#059669" }} />
        </Box>
      )}

      {/* Error */}
      {!isFetchingReviews && fetchReviewsError && (
        <Card sx={{ p: 3, borderRadius: 3 }}>
          <Typography color="error">{fetchReviewsError}</Typography>
        </Card>
      )}

      {/* Main Content */}
      {!isFetchingReviews && !fetchReviewsError && (
        <>
          <RatingOverview />

          <PassengerFeedback />
        </>
      )}
    </Box>
  );
};

export default Reviews;
