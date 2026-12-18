import {
  Avatar,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";

import { Eye, MapPin, Trash } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  openAdminRideDetails,
  setAdminRidePage,
  setAdminRideRowsPerPage,
} from "../../../store/slice/adminRide.slice";

const RidesTable = () => {
  const dispatch = useAppDispatch();

  const { rides, pagination, page, rowsPerPage, isLoading } = useAppSelector(
    (state) => state.adminRide,
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "success";
      case "ongoing":
        return "info";
      case "cancelled":
        return "error";
      case "pending":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid #e2e8f0",
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <TableContainer>
        <Table sx={{ minWidth: 1100 }}>
          <TableHead sx={{ bgcolor: "#f8fafc" }}>
            <TableRow>
              {[
                "Booking ID",
                "Rider",
                "Driver",
                "Route",
                "Date",
                "Fare",
                "Status",
                "Actions",
              ].map((heading) => (
                <TableCell key={heading} sx={{ fontWeight: 700 }}>
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
                  <CircularProgress size={28} />
                </TableCell>
              </TableRow>
            ) : rides.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
                  <Typography color="text.secondary">No rides found</Typography>
                </TableCell>
              </TableRow>
            ) : (
              rides.map((ride) => (
                <TableRow key={ride._id} hover>
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13,
                        color: "#059669",
                        fontWeight: 600,
                      }}
                    >
                      #{ride.bookingId.slice(-8)}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ alignItems: "center" }}
                    >
                      <Avatar
                        src={ride.passenger.image || ""}
                        sx={{
                          width: 34,
                          height: 34,
                          bgcolor: "#d1fae5",
                          color: "#047857",
                          fontSize: 13,
                        }}
                      >
                        {ride.passenger.name?.charAt(0)}
                      </Avatar>

                      <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                        {ride.passenger.name}
                      </Typography>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ alignItems: "center" }}
                    >
                      <Avatar
                        src={ride.driver.image || ""}
                        sx={{
                          width: 34,
                          height: 34,
                          bgcolor: "#dbeafe",
                          color: "#1d4ed8",
                          fontSize: 13,
                        }}
                      >
                        {ride.driver.name?.charAt(0)}
                      </Avatar>

                      <Typography sx={{ fontSize: 13 }}>
                        {ride.driver.name}
                      </Typography>
                    </Stack>
                  </TableCell>

                  <TableCell sx={{ minWidth: 230 }}>
                    <Stack spacing={0.7}>
                      <Stack direction="row" spacing={0.7}>
                        <MapPin size={14} color="#059669" />
                        <Typography sx={{ fontSize: 12 }}>
                          {ride.pickup}
                        </Typography>
                      </Stack>

                      <Stack direction="row" spacing={0.7}>
                        <MapPin size={14} color="#dc2626" />
                        <Typography sx={{ fontSize: 12 }}>
                          {ride.destination}
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Typography sx={{ fontSize: 13 }}>
                      {ride.departureTime
                        ? new Date(ride.departureTime).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            },
                          )
                        : "N/A"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                      ₹{ride.fare.toLocaleString("en-IN")}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={
                        ride.status.charAt(0).toUpperCase() +
                        ride.status.slice(1)
                      }
                      size="small"
                      color={getStatusColor(ride.status)}
                      sx={{ fontWeight: 600 }}
                    />
                  </TableCell>

                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      justifyContent: "center",
                      
                      pt: 5,
                      pb: 5
                    }}
                  >
                    <Tooltip title="View Review">
                      <IconButton
                        size="small"
                        sx={{ color: "primary.main" }}
                        aria-label="View review"
                      >
                        <Eye size={18} />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete Review">
                      <IconButton
                        size="small"
                        sx={{ color: "error.main" }}
                        aria-label="Delete review"
                      >
                        <Trash size={18} />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={pagination.totalRides}
        page={page}
        onPageChange={(_, newPage) => dispatch(setAdminRidePage(newPage))}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) =>
          dispatch(setAdminRideRowsPerPage(Number(e.target.value)))
        }
        rowsPerPageOptions={[5, 10, 25, 50]}
      />
    </Paper>
  );
};

export default RidesTable;
