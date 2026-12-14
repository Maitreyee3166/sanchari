
import {
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { useAppSelector } from "../../../hooks/useRedux";

import { bookingTableHeadings } from "../../../services/json/bookingsTable.data";
import BookingsTableRow from "./BookingsTableRow";

const BookingsTableContent = () => {

  const { bookings, isLoading } = useAppSelector(
    (state) => state.adminBooking
  );

  return (
    <TableContainer sx={{ overflowX: "auto" }}>
      <Table sx={{ minWidth: 1050 }}>
        <TableHead>
          <TableRow sx={{ bgcolor: "action.hover" }}>
            {bookingTableHeadings.map((heading) => (
              <TableCell
                key={heading}
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "text.secondary",
                  whiteSpace: "nowrap",
                }}
              >
                {heading}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

         <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={9} align="center" sx={{ py: 5 }}>
                <CircularProgress size={28} />
              </TableCell>
            </TableRow>
          ) : bookings.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} align="center" sx={{ py: 5 }}>
                <Typography color="text.secondary" sx={{ fontSize: 13 }}>
                  No bookings found.
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            bookings.map((booking) => (
              <BookingsTableRow
                key={booking._id}
                booking={booking}
              />
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default BookingsTableContent;
