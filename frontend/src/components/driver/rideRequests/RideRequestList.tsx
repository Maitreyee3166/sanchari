import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import {
  CalendarDays,
  Clock,
  MapPin,
  Route,
  Users,
  Star,
  CheckCircle2,
  CircleX,
  Search,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  driverRideRequestsAcceptThunk,
  driverRideRequestsRejectThunk,
  driverRideRequestThunk,
} from "../../../store/slice/driver.slice";

import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const RideRequestList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { rideRequests, rideRequestsResponse, isLoading } = useAppSelector(
    (state) => state.driver,
  );

  console.log(rideRequests);
  console.log("rideRequestsResponse?.fare", rideRequestsResponse?.fare);

  // Accept ride request
  const handleAccept = async (id: string) => {
    try {
      const response = await dispatch(
        driverRideRequestsAcceptThunk(id),
      ).unwrap();

      toast.success(response.message || "Ride accepted successfully");

      await dispatch(driverRideRequestThunk()).unwrap();
    } catch (error: any) {
      toast.error(error || "Failed to accept ride request");
    }
  };

  // Reject ride request
  const handleReject = async (id: string) => {
    try {
      const response = await dispatch(
        driverRideRequestsRejectThunk(id),
      ).unwrap();

      if (response.success) {
        toast.success(response.message || "Ride rejected successfully");

        await dispatch(driverRideRequestThunk()).unwrap();
      }
    } catch (error: any) {
      toast.error(error || "Failed to reject ride request");
    }
  };

  return (
    <>
      {/* Heading */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2.5,
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Typography
          sx={{
            fontSize: 19,
            fontWeight: 800,
            color: "#0f172a",
          }}
        >
          Available Requests
        </Typography>

        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 600,
            color: "#64748b",
            bgcolor: "#f1f5f9",
            px: 1.5,
            py: 0.7,
            borderRadius: 2,
          }}
        >
          {rideRequests.length} requests found
        </Typography>
      </Box>

      {/* Request Cards */}
      <Stack spacing={2.5}>
        {rideRequests.map((ride) => (
          <Paper
            key={ride._id}
            elevation={0}
            sx={{
              p: { xs: 2, sm: 2.5, md: 3 },
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              bgcolor: "#ffffff",
              transition: "all 0.25s ease",
              "&:hover": {
                borderColor: "#6ee7b7",
                boxShadow: "0 8px 28px rgba(15,23,42,0.06)",
                transform: { sm: "translateY(-2px)" },
              },
            }}
          >
            {/* Passenger Information */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                mb: 2.5,
              }}
            >
              <Avatar
                src={ride.passenger.image || undefined}
                sx={{
                  width: 48,
                  height: 48,
                  bgcolor: "#d1fae5",
                  color: "#047857",
                  fontWeight: 800,
                  border: "2px solid #a7f3d0",
                }}
              >
                {ride.passenger.name?.charAt(0)}
              </Avatar>

              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontWeight: 750,
                    color: "#0f172a",
                    fontSize: 14,
                  }}
                >
                  {ride.passenger.name}
                </Typography>

                <Stack
                  direction="row"
                  spacing={0.7}
                  sx={{
                    mt: 0.3,
                    alignItems: "center",
                  }}
                >
                  <Star size={13} fill="#f59e0b" color="#f59e0b" />

                  <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                    9 · 9 rides
                  </Typography>
                </Stack>
              </Box>

              <Box sx={{ flex: 1 }} />

              <Box
                sx={{
                  px: 1.3,
                  py: 0.6,
                  borderRadius: 2,
                  bgcolor:
                    ride.status === "accepted"
                      ? "#d1fae5"
                      : ride.status === "rejected"
                        ? "#fee2e2"
                        : "#fef3c7",
                  color:
                    ride.status === "accepted"
                      ? "#047857"
                      : ride.status === "rejected"
                        ? "#b91c1c"
                        : "#92400e",
                }}
              >
                <Typography sx={{ fontSize: 11, fontWeight: 750 }}>
                  {ride.status?.toUpperCase()}
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ borderColor: "#f1f5f9", mb: 2.5 }} />

            {/* Route and Details */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "1.15fr 0.85fr",
                },
                gap: { xs: 3, md: 4 },
              }}
            >
              {/* Pickup and Drop */}
              <Box>
                <Stack direction="row" spacing={1.5}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      pt: 0.5,
                      flexShrink: 0,
                    }}
                  >
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        border: "3px solid #10b981",
                        borderRadius: "50%",
                      }}
                    />

                    <Box
                      sx={{
                        width: 2,
                        height: 38,
                        borderLeft: "2px dashed #cbd5e1",
                      }}
                    />

                    <MapPin size={18} color="#ef4444" />
                  </Box>

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ mb: 2.5 }}>
                      <Typography
                        sx={{
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: 0.8,
                          color: "#94a3b8",
                        }}
                      >
                        PICKUP LOCATION
                      </Typography>

                      <Typography
                        sx={{
                          fontWeight: 700,
                          color: "#0f172a",
                          fontSize: 14,
                          mt: 0.5,
                          lineHeight: 1.5,
                          overflowWrap: "anywhere",
                        }}
                      >
                        {ride.pickupLocation.address}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography
                        sx={{
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: 0.8,
                          color: "#94a3b8",
                        }}
                      >
                        DROP LOCATION
                      </Typography>

                      <Typography
                        sx={{
                          fontWeight: 700,
                          color: "#0f172a",
                          fontSize: 14,
                          mt: 0.5,
                          lineHeight: 1.5,
                          overflowWrap: "anywhere",
                        }}
                      >
                        {ride.dropLocation.address}
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Box>

              {/* Ride Details */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 2.5,
                  alignContent: "center",
                  bgcolor: "#f8fafc",
                  borderRadius: 2.5,
                  p: 2,
                }}
              >
                {/* Date */}
                <Box>
                  <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{ alignItems: "center" }}
                  >
                    <CalendarDays size={15} color="#64748b" />
                    <Typography
                      sx={{ fontSize: 10, color: "#94a3b8", fontWeight: 700 }}
                    >
                      DATE
                    </Typography>
                  </Stack>

                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      mt: 0.7,
                      color: "#1e293b",
                    }}
                  >
                    {new Date(ride.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </Typography>
                </Box>

                {/* Time */}
                <Box>
                  <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{ alignItems: "center" }}
                  >
                    <Clock size={15} color="#64748b" />
                    <Typography
                      sx={{ fontSize: 10, color: "#94a3b8", fontWeight: 700 }}
                    >
                      TIME
                    </Typography>
                  </Stack>

                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      mt: 0.7,
                      color: "#1e293b",
                    }}
                  >
                    {new Date(ride.createdAt).toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    })}
                  </Typography>
                </Box>

                {/* Distance */}
                <Box>
                  <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{ alignItems: "center" }}
                  >
                    <Route size={15} color="#64748b" />
                    <Typography
                      sx={{ fontSize: 10, color: "#94a3b8", fontWeight: 700 }}
                    >
                      DISTANCE
                    </Typography>
                  </Stack>

                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      mt: 0.7,
                      color: "#1e293b",
                    }}
                  >
                    {Number(ride.distance).toFixed(2)} km
                  </Typography>
                </Box>

                {/* Passengers */}
                <Box>
                  <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{ alignItems: "center" }}
                  >
                    <Users size={15} color="#64748b" />
                    <Typography
                      sx={{ fontSize: 10, color: "#94a3b8", fontWeight: 700 }}
                    >
                      SEATS
                    </Typography>
                  </Stack>

                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      mt: 0.7,
                      color: "#1e293b",
                    }}
                  >
                    {ride.seatsRequested}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Divider sx={{ borderColor: "#f1f5f9", my: 2.5 }} />

            {/* Fare and Actions */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: { xs: "stretch", sm: "center" },
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
              }}
            >
              {/* Fare */}
              <Box>
                <Typography
                  sx={{
                    fontSize: 10,
                    color: "#94a3b8",
                    fontWeight: 700,
                    letterSpacing: 0.7,
                  }}
                >
                  ESTIMATED FARE
                </Typography>

                <Typography
                  sx={{
                    fontSize: 24,
                    fontWeight: 850,
                    color: "#059669",
                    mt: 0.3,
                  }}
                >
                  ₹ {ride?.booking?.fare ?? ride.fare}
                </Typography>
              </Box>

              {/* Actions */}
              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  flexWrap: "wrap",
                  alignItems: "center",
                  width: { xs: "100%", sm: "auto" },
                  "& .MuiButton-root": {
                    borderRadius: 2,
                    px: 2,
                    py: 1,
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "none",
                    boxShadow: "none",
                    whiteSpace: "nowrap",
                  },
                }}
              >
                {/* View Location */}
                {ride.status === "accepted" && (
                  <Button
                    variant="outlined"
                    disabled={
                      !ride.booking?._id ||
                      ride.booking?.bookingStatus === "completed"
                    }
                    // disabled={!ride.booking?.rideId}
                    onClick={() => {
                      const bookingId = ride.booking?._id;
                      // const rideId = ride.booking?.rideId;
                      if (!bookingId) {
                        toast.error(
                          "Booking ID not found. Please refresh ride requests.",
                        );
                        return;
                      }

                      // navigate(`/driver/active-ride/${rideId}`);
                      navigate(`/driver/ride/current-ride/${bookingId}`);
                    }}
                    startIcon={<MapPin size={16} />}
                    sx={{
                      color: "#047857",
                      borderColor: "#a7f3d0",
                      "&:hover": {
                        bgcolor: "#ecfdf5",
                        borderColor: "#059669",
                      },
                    }}
                  >
                    View Location
                  </Button>
                )}

                {/* Accept */}
                <Button
                  variant="contained"
                  disabled={isLoading || ride.status !== "pending"}
                  onClick={() => handleAccept(ride._id)}
                  startIcon={
                    isLoading && ride.status === "pending" ? (
                      <CircularProgress size={15} color="inherit" />
                    ) : (
                      <CheckCircle2 size={16} />
                    )
                  }
                  sx={{
                    bgcolor: "#059669",
                    color: "#fff",
                    "&:hover": { bgcolor: "#047857" },
                    "&.Mui-disabled": {
                      bgcolor:
                        ride.status === "accepted" ? "#d1fae5" : "#e5e7eb",
                      color: ride.status === "accepted" ? "#047857" : "#9ca3af",
                    },
                  }}
                >
                  {ride.status === "accepted" ? "Accepted" : "Accept Request"}
                </Button>

                {/* Reject */}
                <Button
                  variant="outlined"
                  disabled={isLoading || ride.status !== "pending"}
                  onClick={() => handleReject(ride._id)}
                  startIcon={
                    isLoading && ride.status === "pending" ? (
                      <CircularProgress size={15} color="inherit" />
                    ) : (
                      <CircleX size={16} />
                    )
                  }
                  sx={{
                    color: "#dc2626",
                    borderColor: "#fecaca",
                    "&:hover": {
                      bgcolor: "#fef2f2",
                      borderColor: "#dc2626",
                    },
                    "&.Mui-disabled": {
                      borderColor: "#e5e7eb",
                      color: "#9ca3af",
                    },
                  }}
                >
                  {ride.status === "rejected" ? "Rejected" : "Reject Request"}
                </Button>
              </Box>
            </Box>
          </Paper>
        ))}

        {/* Empty State */}
        {rideRequests.length === 0 && (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, sm: 6 },
              textAlign: "center",
              border: "1px dashed #cbd5e1",
              borderRadius: 3,
              bgcolor: "#f8fafc",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                color: "#94a3b8",
              }}
            >
              <Search size={38} />
            </Box>

            <Typography sx={{ fontWeight: 800, mt: 2, color: "#0f172a" }}>
              No ride requests found
            </Typography>

            <Typography sx={{ color: "#64748b", fontSize: 13, mt: 0.7 }}>
              New passenger requests will appear here.
            </Typography>
          </Paper>
        )}
      </Stack>
    </>
  );
};

export default RideRequestList;
