
import {
  Paper,
  Stack,
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";

import { Search } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  setPaymentSearch,
  setPaymentStatusFilter,
  setPaymentMethodFilter,
} from "../../../store/slice/adminPayment.slice";

const PaymentFilters = () => {
  const dispatch = useAppDispatch();

  const {
    search,
    statusFilter,
    methodFilter,
  } = useAppSelector((state) => state.adminPayment);

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        mb: 2.5,
        border: "1px solid #E5E7EB",
        borderRadius: 3,
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{ alignItems: "center" }}
      >
        {/* Search */}
        <TextField
          fullWidth
          size="small"
          placeholder="Search transaction, booking, rider..."
          value={search}
          onChange={(event) =>
            dispatch(setPaymentSearch(event.target.value))
          }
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

        {/* Status filter */}
        <FormControl
          size="small"
          sx={{ minWidth: 155, width: { xs: "100%", md: "auto" } }}
        >
          <Select
            value={statusFilter}
            onChange={(event) =>
              dispatch(setPaymentStatusFilter(event.target.value))
            }
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="paid">Successful</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="processing">Processing</MenuItem>
            <MenuItem value="failed">Failed</MenuItem>
            <MenuItem value="refunded">Refunded</MenuItem>
          </Select>
        </FormControl>

        {/* Method filter */}
        <FormControl
          size="small"
          sx={{ minWidth: 155, width: { xs: "100%", md: "auto" } }}
        >
          <Select
            value={methodFilter}
            onChange={(event) =>
              dispatch(setPaymentMethodFilter(event.target.value))
            }
          >
            <MenuItem value="all">All Methods</MenuItem>
            <MenuItem value="online">Online</MenuItem>
            <MenuItem value="cash">Cash</MenuItem>
          </Select>
        </FormControl>
      </Stack>
    </Paper>
  );
};

export default PaymentFilters;
