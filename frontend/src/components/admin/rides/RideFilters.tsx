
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
  setAdminRideSearch,
  setAdminRideStatus,
} from "../../../store/slice/adminRide.slice";

const RideFilters = () => {
  const dispatch = useAppDispatch();

  const { search, statusFilter } = useAppSelector(
    (state) => state.adminRide
  );

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={1.5}
    >
      <TextField
        size="small"
        placeholder="Search rides..."
        value={search}
        onChange={(e) =>
          dispatch(setAdminRideSearch(e.target.value))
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
        value={statusFilter}
        onChange={(e) =>
          dispatch(setAdminRideStatus(e.target.value))
        }
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="all">All Status</MenuItem>
        <MenuItem value="completed">Completed</MenuItem>
        <MenuItem value="ongoing">Ongoing</MenuItem>
        <MenuItem value="pending">Pending</MenuItem>
        <MenuItem value="cancelled">Cancelled</MenuItem>
      </Select>
    </Stack>
  );
};

export default RideFilters;
