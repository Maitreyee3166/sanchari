import { Box, Card, Rating, Stack, Typography } from "@mui/material";
import { Star } from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const RatingOverview = () => {
  const averageRating = useAppSelector(
    (state) => state.review.averageRating
  );

  const totalReviews = useAppSelector(
    (state) => state.review.totalReviews
  );

  const ratingBreakdown = useAppSelector(
    (state) => state.review.ratingBreakdown
  );

  return (
    <Card
      elevation={0}
      sx={{
        p: { xs: 2, md: 3 },
        borderRadius: 3,
        border: "1px solid #e2e8f0",
        mb: 3,
      }}
    >
      <Typography
        sx={{
          mb: 2.5,
          fontSize: 17,
          fontWeight: 750,
          color: "#0f172a",
        }}
      >
        Rating Overview
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "220px 1fr",
          },
          gap: 3,
          alignItems: "center",
        }}
      >
        {/* Average Rating */}
        <Box
          sx={{
            textAlign: "center",
            borderRight: { md: "1px solid #e2e8f0" },
            pr: { md: 3 },
          }}
        >
          <Typography
            sx={{
              fontSize: 48,
              fontWeight: 800,
              color: "#0f172a",
              lineHeight: 1.2,
            }}
          >
            {(averageRating ?? 0).toFixed(1)}
          </Typography>

          <Rating
            value={Number(averageRating ?? 0)}
            precision={0.1}
            readOnly
          />

          <Typography
            sx={{
              mt: 1,
              fontSize: 12,
              color: "#64748b",
            }}
          >
            Based on {totalReviews ?? 0} reviews
          </Typography>
        </Box>

        {/* Rating Breakdown */}
        <Box>
          {(ratingBreakdown ?? []).map((item) => (
            <Stack
              key={item.stars}
              direction="row"
              spacing={1.5}
              sx={{
                mb: 1.3,
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  width: 42,
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#475569",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                {item.stars}
                <Star
                  size={12}
                  fill="#f59e0b"
                  color="#f59e0b"
                />
              </Typography>

              <Box
                sx={{
                  flex: 1,
                  height: 8,
                  bgcolor: "#e2e8f0",
                  borderRadius: 5,
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    width: `${item.percentage ?? 0}%`,
                    height: "100%",
                    bgcolor: "#f59e0b",
                    borderRadius: 5,
                    transition: "width 0.3s ease",
                  }}
                />
              </Box>

              <Typography
                sx={{
                  width: 25,
                  fontSize: 12,
                  color: "#64748b",
                  textAlign: "right",
                }}
              >
                {item.count ?? 0}
              </Typography>
            </Stack>
          ))}
        </Box>
      </Box>
    </Card>
  );
};

export default RatingOverview;
