import {
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import BookingTableHeader from "./BookingsTableHeader";
import BookingTableRow from "./BookingsTableRow";
import { useAppSelector } from "../../../hooks/useRedux";

const BookingsTable = () => {
  const { bookings, pagination, isLoading } = useAppSelector(
    (state) => state.adminBooking,
  );

  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid #E5E7EB",
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <Box sx={{ p: 2.5 }}>
        <Typography sx={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>
          All Bookings
        </Typography>

        <Typography sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5 }}>
          {pagination.totalBookings} booking(s) found
        </Typography>
      </Box>

      <TableContainer sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 1050 }}>
          <BookingTableHeader />

          <TableBody>
            {isLoading ? (
              <TableRow
                hover
                sx={{
                  "&:hover": {
                    bgcolor: "#F8FAFC",
                  },
                  "& td": {
                    borderBottom: "1px solid #F1F5F9",
                    py: 1.8,
                  },
                }}
              >
                <TableCell colSpan={12} align="center" sx={{ py: 5 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : bookings.length === 0 ? (
              <TableRow
                hover
                sx={{
                  "&:hover": {
                    bgcolor: "#F8FAFC",
                  },
                  "& td": {
                    borderBottom: "1px solid #F1F5F9",
                    py: 1.8,
                  },
                }}
              >
                <TableCell colSpan={12} align="center" sx={{ py: 5 }}>
                  <Typography color="text.secondary">
                    No Booking Found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              <>
                {bookings.map((booking) => (
                  <BookingTableRow key={booking._id} booking={booking} />
                ))}{" "}
              </>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default BookingsTable;
