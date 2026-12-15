
import {
  Chip,
  TableCell,
  TableRow,
} from "@mui/material";
import type { DriverRide } from "../../../types/interface/driver/dashboard.interface";

interface RideTableRowProps {
  ride: DriverRide;
}

const RideTableRow = ({ ride }: RideTableRowProps) => {
  if (!ride.bookings?.length) return null;

  return (
    <>
      {ride.bookings.map((booking) => (
        <TableRow key={booking.bookingId} hover>
          {/* Booking ID */}
          <TableCell
            sx={{
              fontSize: 12,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            {booking.bookingId?.slice(-8).toUpperCase() || "N/A"}
          </TableCell>

          {/* Passenger Name */}
          <TableCell sx={{ fontSize: 13 }}>
            {booking.passenger?.name || "N/A"}
          </TableCell>

          {/* Pickup */}
          <TableCell sx={{ fontSize: 13 }}>
            {ride.pickupLocation?.address ||
              ride.pickupLocation?.name ||
              "Not available"}
          </TableCell>

          {/* Destination */}
          <TableCell sx={{ fontSize: 13 }}>
            {ride.dropLocation?.address ||
              ride.dropLocation?.name ||
              "Not available"}
          </TableCell>

          {/* Departure Date */}
          <TableCell
            sx={{
              fontSize: 12,
              whiteSpace: "nowrap",
            }}
          >
            {ride.departureTime
              ? new Date(ride.departureTime).toLocaleString(
                  "en-IN",
                  {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }
                )
              : "Not available"}
          </TableCell>

          {/* Fare */}
          <TableCell
            sx={{
              fontSize: 13,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            ₹{Number(booking.fare || 0).toLocaleString("en-IN")}
          </TableCell>

          {/* Booking Status */}
          <TableCell>
            <Chip
              label={booking.status}
              size="small"
              sx={{
                backgroundColor:
                  booking.status === "completed"
                    ? "#ECFDF5"
                    : booking.status === "confirmed"
                      ? "#EFF6FF"
                      : "#FEF2F2",
                color:
                  booking.status === "completed"
                    ? "#059669"
                    : booking.status === "confirmed"
                      ? "#2563EB"
                      : "#DC2626",
                fontWeight: 600,
                fontSize: 11,
                textTransform: "capitalize",
              }}
            />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
};

export default RideTableRow;
