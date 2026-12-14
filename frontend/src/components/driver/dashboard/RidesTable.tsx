import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { useAppSelector } from "../../../hooks/useRedux";
import RideTableRow from "./RideTableRow";

const RidesTable = () => {
  const { rides } = useAppSelector(
    (state) => state.driverdashboard
  );

  console.log("Driver rides:", rides);

  if (!rides || rides.length === 0) {
    return (
      <Box sx={{ py: 5, textAlign: "center" }}>
        <Typography sx={{ color: "#64748B", fontSize: 14 }}>
          No rides found.
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        overflowX: "auto",
      }}
    >
      <Table sx={{ minWidth: 750 }}>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#F8FAFC" }}>
            {[
              "Ride ID",
              "Name",
              "Pickup",
              "Destination",            
              "Departure Date",
              "Fair",
              "Status",
            ].map((heading) => (
              <TableCell
                key={heading}
                sx={{
                  fontWeight: 700,
                  fontSize: 12,
                  color: "#64748B",
                  whiteSpace: "nowrap",
                  py: 2,
                }}
              >
                {heading}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        {/* <TableBody>
          {rides.map((ride) => (
            <TableRow key={ride._id} hover>
              <TableCell
                sx={{
                  fontSize: 12,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                {ride._id?.slice(-8).toUpperCase() || "N/A"}
              </TableCell>

              <TableCell sx={{ fontSize: 13 }}>
                {ride.pickupLocation?.address ||
                  ride.pickupLocation?.name ||
                  "Not available"}
              </TableCell>

              <TableCell sx={{ fontSize: 13 }}>
                {ride.dropLocation?.address ||
                  ride.dropLocation?.name ||
                  "Not available"}
              </TableCell>

              <TableCell
                sx={{ fontSize: 12, whiteSpace: "nowrap" }}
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

              <TableCell>
                <Chip
                  label={ride.status || "Created"}
                  size="small"
                  sx={{
                    backgroundColor: "#ECFDF5",
                    color: "#059669",
                    fontWeight: 600,
                    fontSize: 11,
                    textTransform: "capitalize",
                  }}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody> */}

        <TableBody>
  {rides.map((ride) => (
    <RideTableRow key={ride._id} ride={ride} />
  ))}
</TableBody>
      </Table>
    </TableContainer>
  );
};

export default RidesTable;
