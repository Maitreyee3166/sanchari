import { useEffect } from "react";
import { Alert, Box } from "@mui/material";

import RatingOverview from "../../components/admin/reviews/RatingOverview";
import ReviewsTable from "../../components/admin/reviews/ReviewsTable";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { getAdminReviewsThunk } from "../../store/slice/review.slice";

const Reviews = () => {
  const dispatch = useAppDispatch();

  const {

  adminReviewSearch,
  adminReviewRatingFilter,
  adminReviewPage,
  adminReviewRowsPerPage,
  adminReviewsError,
} = useAppSelector((state) => state.review);

  useEffect(() => {
  dispatch(
    getAdminReviewsThunk({
      page: adminReviewPage + 1,
      limit: adminReviewRowsPerPage,
      search: adminReviewSearch,
      rating: adminReviewRatingFilter,
    })
  );
}, [
  dispatch,
  adminReviewPage,
  adminReviewRowsPerPage,
  adminReviewSearch,
  adminReviewRatingFilter,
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
      {adminReviewsError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {adminReviewsError}
        </Alert> 
      )}

      <RatingOverview />

      <ReviewsTable />
    </Box>
  );
};

export default Reviews;
