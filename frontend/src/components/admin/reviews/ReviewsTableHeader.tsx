
import {
  Box,
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { Search } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  setAdminReviewSearch,
  setAdminReviewRatingFilter,
} from "../../../store/slice/review.slice";

const ReviewsTableHeader = () => {
  const dispatch = useAppDispatch();

  const {
    adminReviewSearch,
    adminReviewRatingFilter,
  } = useAppSelector((state) => state.review);

  return (
    <Box
      sx={{
        p: 2.5,
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        gap: 2,
      }}
    >
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          All Reviews
        </Typography>

        <Typography color="text.secondary">
          View passenger and driver feedback.
        </Typography>
      </Box>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <TextField
          size="small"
          placeholder="Search reviews..."
          value={adminReviewSearch}
          onChange={(event) =>
            dispatch(setAdminReviewSearch(event.target.value))
          }
          sx={{ minWidth: { sm: 220 } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={18} />
                </InputAdornment>
              ),
            },
          }}
        />

        <Select
          size="small"
          value={adminReviewRatingFilter}
          onChange={(event) =>
            dispatch(setAdminReviewRatingFilter(event.target.value))
          }
          sx={{ minWidth: 130 }}
        >
          <MenuItem value="all">All Ratings</MenuItem>

          {[5, 4, 3, 2, 1].map((rating) => (
            <MenuItem key={rating} value={String(rating)}>
              {rating} Stars
            </MenuItem>
          ))}
        </Select>
      </Stack>
    </Box>
  );
};

export default ReviewsTableHeader;
