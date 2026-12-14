import {
  Box,
  Card,
  Divider,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { MessageSquareText, Search } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  selectFilteredDriverReviews,
  setReviewRatingFilter,
  setReviewSearch,
} from "../../../store/slice/review.slice";

import ReviewCard from "./ReviewCard";

const PassengerFeedback = () => {
  const dispatch = useAppDispatch();

  const { search, ratingFilter } = useAppSelector(
    (state) => state.review
  );

  const filteredReviews = useAppSelector(
    selectFilteredDriverReviews
  );

  return (
    <Card
      elevation={0}
      sx={{
        p: { xs: 2, md: 3 },
        borderRadius: 3,
        border: "1px solid #e2e8f0",
      }}
    >
      {/* Feedback Header */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{
          mb: 2.5,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography
            sx={{ fontSize: 18, fontWeight: 750 }}
            color="#0f172a"
          >
            Passenger Feedback
          </Typography>

          <Typography color="#64748b" sx={{ mt: 0.4, fontSize: 13 }}>
            Read what passengers say about their journeys.
          </Typography>
        </Box>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <TextField
            size="small"
            placeholder="Search passenger or review..."
            value={search}
            onChange={(event) =>
              dispatch(setReviewSearch(event.target.value))
            }
            sx={{
              minWidth: { sm: 240 },
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                bgcolor: "#fff",
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={18} color="#94a3b8" />
                  </InputAdornment>
                ),
              },
            }}
          />

          <TextField
            select
            size="small"
            value={ratingFilter}
            onChange={(event) =>
              dispatch(setReviewRatingFilter(event.target.value))
            }
            sx={{
              minWidth: 145,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                bgcolor: "#fff",
              },
            }}
          >
            <MenuItem value="all">All Ratings</MenuItem>
            <MenuItem value="5">5 Stars</MenuItem>
            <MenuItem value="4">4 Stars</MenuItem>
            <MenuItem value="3">3 Stars</MenuItem>
            <MenuItem value="2">2 Stars</MenuItem>
            <MenuItem value="1">1 Star</MenuItem>
          </TextField>
        </Stack>
      </Stack>

      <Divider sx={{ mb: 2.5 }} />

      {/* Reviews */}
      {filteredReviews.length > 0 ? (
        <Stack spacing={2}>
          {filteredReviews.map((review) => (
            <ReviewCard
              key={review._id}
              reviewId={review._id}
            />
          ))}
        </Stack>
      ) : (
        <Box sx={{ textAlign: "center", py: 7 }}>
      <Box
        sx={{
          width: 60,
          height: 60,
          borderRadius: "50%",
          bgcolor: "#f1f5f9",
          display: "grid",
          placeItems: "center",
          mx: "auto",
          mb: 2,
        }}
      >
        <MessageSquareText size={27} color="#94a3b8" />
      </Box>

      <Typography sx={{ fontWeight: 700 }} color="#334155">
        No reviews found
      </Typography>

      <Typography color="#94a3b8" sx={{ fontSize: 13, mt: 0.5 }}>
        Try changing your search or rating filter.
      </Typography>
    </Box>
      )}
    </Card>
  );
};

export default PassengerFeedback;