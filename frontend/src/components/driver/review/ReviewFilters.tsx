import { MenuItem, Paper, Stack, TextField } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { setReviewRatingFilter, setReviewSearch } from "../../../store/slice/review.slice";

const ReviewFilters = () => {
  const dispatch = useAppDispatch();

  const { search, ratingFilter } = useAppSelector(
    (state) => state.review
  );

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        border: "1px solid #E5E7EB",
        borderRadius: 3,
        mb: 2,
      }}
    >
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search passenger or comment..."
          value={search}
          onChange={(e) => dispatch(setReviewSearch(e.target.value))}
        />

        <TextField
          select
          size="small"
          value={ratingFilter}
          onChange={(e) => dispatch(setReviewRatingFilter(e.target.value))}
          sx={{ minWidth: { xs: "100%", sm: 160 } }}
        >
          <MenuItem value="all">All Ratings</MenuItem>
          {[5, 4, 3, 2, 1].map((rating) => (
            <MenuItem key={rating} value={String(rating)}>
              {rating} Stars
            </MenuItem>
          ))}
        </TextField>
      </Stack>
    </Paper>
  );
};

export default ReviewFilters;