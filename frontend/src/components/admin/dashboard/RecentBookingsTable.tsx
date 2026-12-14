import {
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useAppSelector } from "../../../hooks/useRedux";
import {
  getBookingStatusColor,
  recentBookingHeadings,
} from "../../../services/json/dashboardCard.input";

const RecentBookingsTable = () => {
  const bookings = useAppSelector((state) =>
    state.adminBooking.bookings.slice(0, 5),
  );

  return (
    <Box sx={{ overflowX: "auto", mt: 2 }}>
      <Table sx={{ minWidth: 650 }}>
        <TableHead>
          <TableRow
            sx={{
              bgcolor: "action.hover",
            }}
          >
            {recentBookingHeadings.map((heading) => (
              <TableCell
                key={heading}
                sx={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: "text.secondary",
                  borderBottom: 1,
                  borderColor: "divider",
                  whiteSpace: "nowrap",
                  py: 1.5,
                  textAlign: "center",
                }}
              >
                {heading}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <TableRow
                hover
                key={booking._id}
                sx={{
                  "&:last-child td": {
                    borderBottom: 0,
                  },
                }}
              >
                <TableCell
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "primary.main",
                  }}
                >
                  {booking.bookingIdText}
                </TableCell>

                <TableCell
                  sx={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "text.primary",
                  }}
                >
                  {booking.passenger?.name || "—"}
                </TableCell>

                <TableCell
                  sx={{
                    fontSize: 12,
                    color: "text.secondary",
                    minWidth: 160,
                  }}
                >
                  {booking.pickup} → {booking.destination}
                </TableCell>

                <TableCell
                  sx={{
                    fontSize: 12,
                    color: "text.secondary",
                  }}
                >
                  {booking.driver?.name || "—"}
                </TableCell>

                <TableCell
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "text.primary",
                    whiteSpace: "nowrap",
                  }}
                >
                  ₹{booking.fare?.toLocaleString("en-IN") ?? 0}
                </TableCell>

                <TableCell>
                  <Chip
                    size="small"
                    label={booking.bookingStatus}
                    color={getBookingStatusColor(booking.bookingStatus)}
                    sx={{
                      fontWeight: 700,
                      fontSize: 10,
                      textTransform: "capitalize",
                      borderRadius: 1.5,
                    }}
                  />
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                <Typography color="text.secondary" variant="body2">
                  No recent bookings available.
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Box>
  );
};

export default RecentBookingsTable;
