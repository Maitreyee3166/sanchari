
import {
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";

import { Search } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  setAdminReviewSearch,
  setAdminReviewRatingFilter,
} from "../../../store/slice/review.slice";

const ReviewsTableFilters = () => {
  const dispatch = useAppDispatch();

  const { adminReviewSearch, adminReviewRatingFilter } =
    useAppSelector((state) => state.review);

  return (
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
  );
};

export default ReviewsTableFilters;
