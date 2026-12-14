
import {
  FormControl,
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";

import { Search } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  setAdminBookingSearch,
  setAdminBookingStatus,
  setAdminBookingPaymentFilter,
} from "../../../store/slice/adminBooking.slice";

const BookingFilters = () => {
  const dispatch = useAppDispatch();

  const {
    search,
    statusFilter,
    paymentFilter,
  } = useAppSelector((state) => state.adminBooking);

  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={2}
      sx={{ width: { xs: "100%", md: "auto" } }}
    >
      <TextField
        fullWidth
        size="small"
        placeholder="Search booking, rider, driver or route..."
        value={search}
        onChange={(e) =>
          dispatch(setAdminBookingSearch(e.target.value))
        }
        sx={{ minWidth: { md: 300 } }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search size={18} color="#94A3B8" />
              </InputAdornment>
            ),
          },
        }}
      />

      <FormControl size="small" sx={{ minWidth: 160 }}>
        <Select
          value={statusFilter}
          onChange={(e) =>
            dispatch(setAdminBookingStatus(e.target.value))
          }
        >
          <MenuItem value="all">All Booking Status</MenuItem>
          <MenuItem value="confirmed">Confirmed</MenuItem>
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="completed">Completed</MenuItem>
          <MenuItem value="cancelled">Cancelled</MenuItem>
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 150 }}>
        <Select
          value={paymentFilter}
          onChange={(e) =>
            dispatch(setAdminBookingPaymentFilter(e.target.value))
          }
        >
          <MenuItem value="all">All Payments</MenuItem>
          <MenuItem value="paid">Paid</MenuItem>
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="refunded">Refunded</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  );
};

export default BookingFilters;
