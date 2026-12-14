
import { Box, Paper, Stack, Typography } from "@mui/material";
import { Star } from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const RatingOverview = () => {
  const { adminReviewStats } = useAppSelector(
    (state) => state.review
  );

  const {
    averageRating,
    totalReviews,
    ratingBreakdown,
  } = adminReviewStats;

  const renderStars = (rating: number) => (
    <Stack direction="row" spacing={0.3}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={17}
          fill={star <= rating ? "#f59e0b" : "none"}
          color={star <= rating ? "#f59e0b" : "#cbd5e1"}
        />
      ))}
    </Stack>
  );

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        mb: 4,
        border: "1px solid #e2e8f0",
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h6"
        sx={{ fontWeight: 700, mb: 3 }}
      >
        Rating Overview
      </Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={4}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
        }}
      >
        {/* Average rating */}
        <Box>
          <Typography
            variant="h3"
            sx={{ fontWeight: 700 }}
          >
            {averageRating.toFixed(1)}
          </Typography>

          {renderStars(Math.round(averageRating))}

          <Typography
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            Based on {totalReviews} reviews
          </Typography>
        </Box>

        {/* Rating breakdown */}
        <Box sx={{ width: { xs: "100%", sm: "55%" } }}>
          {[5, 4, 3, 2, 1].map((rating) => {
            const count =
              ratingBreakdown[
                rating as keyof typeof ratingBreakdown
              ] ?? 0;

            const percentage =
              totalReviews > 0
                ? (count / totalReviews) * 100
                : 0;

            return (
              <Stack
                key={rating}
                direction="row"
                spacing={1.5}
                sx={{
                  alignItems: "center",
                  mb: 1,
                }}
              >
                <Typography sx={{ width: 12 }}>
                  {rating}
                </Typography>

                <Star
                  size={14}
                  fill="#f59e0b"
                  color="#f59e0b"
                />

                <Box
                  sx={{
                    flex: 1,
                    height: 9,
                    bgcolor: "#f1f5f9",
                    borderRadius: 5,
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: `${percentage}%`,
                      height: "100%",
                      bgcolor: "#f59e0b",
                      borderRadius: 5,
                      transition: "width 0.3s ease",
                    }}
                  />
                </Box>

                <Typography
                  color="text.secondary"
                  sx={{
                    width: 30,
                    textAlign: "right",
                    fontSize: 13,
                  }}
                >
                  {count}
                </Typography>
              </Stack>
            );
          })}
        </Box>
      </Stack>
    </Paper>
  );
};

export default RatingOverview;
