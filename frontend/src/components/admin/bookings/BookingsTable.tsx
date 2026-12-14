import {
  Box,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TablePagination,
  Typography,
} from "@mui/material";
import { setAdminBookingPage, setAdminBookingRowsPerPage } from "../../../store/slice/adminBooking.slice";
import BookingTableHeader from "./BookingsTableHeader";
import BookingTableRow from "./BookingsTableRow";
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

// Other imports...

const BookingsTable = () => {
  const dispatch = useAppDispatch();

  const { bookings, pagination, page, rowsPerPage } = useAppSelector(
    (state) => state.adminBooking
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
            {bookings.map((booking) => (
              <BookingTableRow
                key={booking._id}
                booking={booking}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={pagination.totalBookings}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
        onPageChange={(_, newPage) =>
          dispatch(setAdminBookingPage(newPage))
        }
        onRowsPerPageChange={(event) =>
          dispatch(setAdminBookingRowsPerPage(Number(event.target.value)))
        }
      />
    </Paper>
  );
};

export default BookingsTable;