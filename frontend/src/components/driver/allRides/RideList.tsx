
import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import {
  CalendarDays,
  Clock3,
  Users,
  IndianRupee,
  Eye,
  CarFront,
  MapPin,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  clearAllRideFilters,
  getDriverAllRidesThunk,
  setSelectedAllRide,
} from "../../../store/slice/driver.slice";

import {
  formatDate,
  formatTime,
  getDepartureTime,
  getDropAddress,
  getPassengerName,
  getPickupAddress,
  getStatusLabel,
  statusStyles,
} from "../../../services/helper/driverRide.utils";

const RideList = () => {
  const dispatch = useAppDispatch();

  const {
    allRides,
    pagination,
    selectedRideStatus,
    allRidesLoading,
    allRidesError,
    allRideSearch,
  } = useAppSelector((state) => state.driver);

  const handleViewDetails = (rideId: string) => {
    const ride = allRides.find((item) => item._id === rideId);

    if (ride) {
      dispatch(setSelectedAllRide(ride));
    }
  };


  console.log("selectedRideStatus", allRides);
  
  const handleRetry = () => {
    dispatch(
      getDriverAllRidesThunk({
        status: selectedRideStatus,
        search: allRideSearch.trim(),
        page: pagination.currentPage,
        limit: pagination.limit,
      })
    );
  };

return (
<>
{!allRidesLoading && !allRidesError && (
  <Stack spacing={2.5}>
    {allRides.length > 0 ? (
      allRides.map((ride) => {
        const status = ride.rideCategory || "unknown";
        const style = statusStyles[status] || statusStyles.unknown;
        const passengerName = getPassengerName(ride);
        const departureTime = getDepartureTime(ride);

        return (
          <Paper
            key={ride._id}
            elevation={0}
            sx={{
              p: { xs: 2, sm: 2.8 },
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              bgcolor: "#ffffff",
              transition: "all 0.2s ease",
              "&:hover": {
                borderColor: "#6ee7b7",
                boxShadow: "0 8px 28px rgba(15,23,42,0.06)",
                transform: { sm: "translateY(-2px)" },
              },
            }}
          >
            {/* Passenger Header */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
                flexWrap: "wrap",
                mb: 2.5,
              }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center", minWidth: 0 }}
              >
                <Avatar
                  src={ride.passenger?.image || undefined}
                  sx={{
                    width: 46,
                    height: 46,
                    bgcolor: "#d1fae5",
                    color: "#047857",
                    fontWeight: 800,
                  }}
                >
                  {passengerName.charAt(0).toUpperCase()}
                </Avatar>

                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontWeight: 750,
                      color: "#0f172a",
                      fontSize: 14,
                    }}
                  >
                    {passengerName}
                  </Typography>

                  <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
                    Passenger
                  </Typography>
                </Box>
              </Stack>

              <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
                <Chip
                  label={getStatusLabel(status)}
                  size="small"
                  sx={{
                    bgcolor: style.bg,
                    color: style.color,
                    fontWeight: 700,
                    borderRadius: 1.5,
                    fontSize: 11,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 11,
                    color: "#94a3b8",
                    mt: 0.7,
                  }}
                >
                  ID: {ride._id.slice(-8).toUpperCase()}
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ borderColor: "#f1f5f9", mb: 2.5 }} />

            {/* Route and Ride Information */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1.15fr 0.85fr",
                },
                gap: { xs: 3, sm: 2.5 },
              }}
            >
              {/* Route */}
              <Stack direction="row" spacing={1.8}>
                <Stack
                  sx={{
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
                      height: 38,
                      borderLeft: "2px dashed #cbd5e1",
                    }}
                  />

                  <MapPin size={18} color="#ef4444" />
                </Stack>

                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      sx={{
                        fontSize: 10,
                        fontWeight: 800,
                        letterSpacing: 0.8,
                        color: "#94a3b8",
                      }}
                    >
                      PICKUP LOCATION
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#334155",
                        mt: 0.6,
                        lineHeight: 1.5,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {/* {getPickupAddress(ride)} */}
                      {ride.pickupLocation?.address}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        fontSize: 10,
                        fontWeight: 800,
                        letterSpacing: 0.8,
                        color: "#94a3b8",
                      }}
                    >
                      DROP LOCATION
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#334155",
                        mt: 0.6,
                        lineHeight: 1.5,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {/* {getDropAddress(ride)} */}
                      {ride.dropLocation?.address}
                    </Typography>
                  </Box>
                </Box>
              </Stack>

              {/* Ride Information */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 2.5,
                  alignContent: "center",
                  bgcolor: "#f8fafc",
                  borderRadius: 2.5,
                  p: 2,
                }}
              >
                {[
                  {
                    icon: <CalendarDays size={15} />,
                    label: "DATE",
                    value: formatDate(ride.departureTime),
                  },
                  {
                    icon: <Clock3 size={15} />,
                    label: "TIME",
                    value: formatTime(ride.departureTime),
                  },
                  {
                    icon: <Users size={15} />,
                    label: "SEATS",
                    value: `${ride.seatsRequested ?? "—"} seat(s)`,
                  },
                  {
                    icon: <IndianRupee size={15} />,
                    label: "FARE",
                    value: `₹${ride.fare ?? "—"}`,
                  },
                ].map((item) => (
                  <Box key={item.label}>
                    <Stack
                      direction="row"
                      spacing={0.8}
                      sx={{ alignItems: "center", mb: 0.7 }}
                    >
                      <Box sx={{ color: "#64748b", display: "flex" }}>
                        {item.icon}
                      </Box>

                      <Typography
                        sx={{
                          fontSize: 10,
                          fontWeight: 800,
                          letterSpacing: 0.5,
                          color: "#94a3b8",
                        }}
                      >
                        {item.label}
                      </Typography>
                    </Stack>

                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#334155",
                      }}
                    >
                      {item.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <Divider sx={{ borderColor: "#f1f5f9", my: 2.5 }} />

            {/* Footer */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: { xs: "stretch", sm: "center" },
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: 0.7,
                    color: "#94a3b8",
                  }}
                >
                  BOOKING FARE
                </Typography>

                <Typography
                  sx={{
                    fontSize: 23,
                    fontWeight: 800,
                    color: "#059669",
                    mt: 0.3,
                  }}
                >
                  ₹{ride.fare ?? "—"}
                </Typography>
              </Box>

              <Button
                variant="outlined"
                startIcon={<Eye size={16} />}
                onClick={() => handleViewDetails(ride._id)}
                sx={{
                  width: { xs: "100%", sm: "auto" },
                  borderColor: "#a7f3d0",
                  color: "#047857",
                  bgcolor: "#ecfdf5",
                  borderRadius: 2,
                  px: 2.5,
                  py: 1,
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": {
                    bgcolor: "#d1fae5",
                    borderColor: "#34d399",
                  },
                }}
              >
                View Details
              </Button>
            </Box>
          </Paper>
        );
      })
    ) : (
      /* Empty State */
      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, sm: 6 },
          textAlign: "center",
          border: "1px dashed #cbd5e1",
          borderRadius: 3,
          bgcolor: "#ffffff",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <CarFront size={42} color="#94a3b8" />
        </Box>

        <Typography sx={{ fontWeight: 800, color: "#0f172a", mt: 2 }}>
          No rides found
        </Typography>

        <Typography sx={{ fontSize: 13, color: "#64748b", mt: 0.7 }}>
          There are no rides matching your current filters.
        </Typography>

        <Button
          onClick={() => dispatch(clearAllRideFilters())}
          sx={{
            mt: 2,
            color: "#059669",
            fontWeight: 700,
            textTransform: "none",
          }}
        >
          Clear Filters
        </Button>
      </Paper>
    )}
      </Stack>
  )}
</>
);
};

export default RideList;

