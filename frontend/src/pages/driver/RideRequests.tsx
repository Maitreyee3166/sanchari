import { useEffect } from "react";

import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Avatar,
  Paper,
  Divider,
  Stack,
  FormControl,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";

import {
  Search,
  MapPin,
  CalendarDays,
  Clock,
  Users,
  ArrowRight,
  Navigation,
  Star,
  Route,
  CheckCircle2,
  SlidersHorizontal,
  CircleX,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import {
  driverRideRequestsAcceptThunk,
  driverRideRequestsRejectThunk,
  driverRideRequestThunk,
} from "../../store/slice/driver.slice";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const RideRequests = () => {
  const dispatch = useAppDispatch();

  const { rideRequests, pickupAddress, dropAddress, isLoading } = useAppSelector(
    (state) => state.driver,
  );
  
  const navigate = useNavigate()

console.log("rideRequests", rideRequests);


  useEffect(() => {
    const response = dispatch(driverRideRequestThunk()).unwrap();
    console.log("response in ride request", response);
  }, [dispatch]);

  const handleAccept = async (id: string) => {
    try {
      const response = await dispatch(
        driverRideRequestsAcceptThunk(id),
      ).unwrap();
      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleReject = async (id: string) => {
    const response = await dispatch(driverRideRequestsRejectThunk(id)).unwrap();
    if (response.success) {
      toast.success(response.message);
    }
  };

  return (
    <Box sx={{ width: "100%", minHeight: "100vh", mt: "45px" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 4,
        }}
      >
        {/* <Box>
          <Typography
            sx={{
              fontSize: { xs: 23, sm: 28 },
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            Find Ride Requests
          </Typography>

          <Typography sx={{ color: "#64748b", fontSize: 14, mt: 0.5 }}>
            Discover passengers travelling along your route.
          </Typography>
        </Box> */}

        {/* <Chip
          icon={<Navigation size={15} />}
          label="Kolkata, West Bengal"
          sx={{
            bgcolor: "#ecfdf5",
            color: "#059669",
            fontWeight: 600,
            borderRadius: 2,
            height: 36,
          }}
        /> */}
      </Box>

      {/* Summary cards */}
      {/* <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 2,
          mb: 4,
        }}
      >
        {[
          {
            label: "Available Requests",
            value: 1,
            icon: <CarFront size={21} />,
            color: "#059669",
            bg: "#ecfdf5",
          },
          {
            label: "Best Route Match",
            // value: 4,
            icon: <Route size={21} />,
            color: "#2563eb",
            bg: "#eff6ff",
          },
          {
            label: "Accepted Requests",
            // value: 8,
            icon: <CheckCircle2 size={21} />,
            color: "#7c3aed",
            bg: "#f5f3ff",
          },
          {
            label: "Potential Earnings",
            // value: 8,
            icon: <IndianRupee size={21} />,
            color: "#d97706",
            bg: "#fffbeb",
          },
        ].map((item) => (
          <Paper
            key={item.label}
            elevation={0}
            sx={{
              p: 2.2,
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              bgcolor: "#fff",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  bgcolor: item.bg,
                  color: item.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {item.icon}
              </Box>
            </Box>

            <Typography
              sx={{
                fontSize: { xs: 20, sm: 25 },
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              {item.value}
            </Typography>

            <Typography sx={{ fontSize: 12, color: "#64748b", mt: 0.5 }}>
              {item.label}
            </Typography>
          </Paper>
        ))}
      </Box> */}

      {/* Route preference banner */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          mb: 3,
          borderRadius: 3,
          bgcolor: "#ecfdf5",
          border: "1px solid #a7f3d0",
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box
          sx={{
            bgcolor: "#059669",
            color: "white",
            width: 45,
            height: 45,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Navigation size={22} />
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontWeight: 700, color: "#065f46", fontSize: 14 }}>
            Your preferred route
          </Typography>
          <Typography sx={{ color: "#047857", fontSize: 13, mt: 0.5 }}>
            {pickupAddress === null ? (
  "No Route Selected Yet"
) : (
  <div className="flex items-center gap-2">
    <span>{(pickupAddress.address).split(",").slice(0, 5).join(".")}</span>
    <ArrowRight size={20} color="#047857" />
    <span>{dropAddress?.address?.split(",").slice(0, 5).join(".") || "Destination unavailable"}</span>
  </div>
)}
          </Typography>
        </Box>

        <Button
          variant="outlined"
          sx={{
            borderColor: "#059669",
            color: "#047857",
            textTransform: "none",
            fontWeight: 600,
            display: { xs: "none", sm: "flex" },
          }}
        >
          Edit Route
        </Button>
      </Paper>

      {/* Search and filters */}
      <Paper
        elevation={0}
        sx={{
          p: 2,
          border: "1px solid #e2e8f0",
          borderRadius: 3,
          mb: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Search passenger, pickup or destination..."
            // value={search}
            // onChange={(e) => setSearch(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={19} color="#94a3b8" />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          />

          <FormControl size="small" sx={{ minWidth: { xs: "100%", md: 175 } }}>
            <Select
              // value={minMatch}
              // onChange={(e) => setMinMatch(e.target.value)}
              displayEmpty
              sx={{ borderRadius: 2 }}
            >
              <MenuItem value="all">All Match Scores</MenuItem>
              <MenuItem value="90">90% and above</MenuItem>
              <MenuItem value="80">80% and above</MenuItem>
              <MenuItem value="70">70% and above</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: { xs: "100%", md: 175 } }}>
            <Select
              // value={sortBy}
              // onChange={(e) => setSortBy(e.target.value)}
              sx={{ borderRadius: 2 }}
              startAdornment={
                <InputAdornment position="start">
                  <SlidersHorizontal size={16} />
                </InputAdornment>
              }
            >
              <MenuItem value="match">Best Match</MenuItem>
              <MenuItem value="fare">Highest Fare</MenuItem>
              <MenuItem value="distance">Shortest Distance</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Request list heading */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography sx={{ fontSize: 18, fontWeight: 800, color: "#0f172a" }}>
          Available Requests
        </Typography>

        <Typography sx={{ fontSize: 13, color: "#64748b" }}>
          {rideRequests.length} requests found
        </Typography>
      </Box>

      {/* Ride request cards */}
      <Stack spacing={2.5}>
        {rideRequests.map((ride) => (
          <Paper
            key={ride._id}
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              border: "1px solid #e2e8f0",
              borderRadius: 3,
              transition: "0.2s",
              "&:hover": {
                borderColor: "#6ee7b7",
                boxShadow: "0 8px 25px rgba(15,23,42,0.05)",
              },
            }}
          >
            {/* Card top */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: 2,
                mb: 2.5,
              }}
            >
              <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                <Avatar
                  sx={{
                    width: 45,
                    height: 45,
                    bgcolor: "#d1fae5",
                    color: "#047857",
                    fontWeight: 700,
                  }}
                >
                  {ride.passenger.image}
                </Avatar>

                <Box>
                  <Typography sx={{ fontWeight: 700, color: "#0f172a" }}>
                    {ride.passenger.name}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center" }}
                  >
                    <Star size={13} fill="#f59e0b" color="#f59e0b" />
                    <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                      9 · 9 rides
                    </Typography>
                  </Stack>
                </Box>
              </Box>

              {/* <Box sx={{ textAlign: "right" }}>
                <Chip
                  label={`8 Match`}
                  size="small"
                  sx={{
                    bgcolor: "#dcfce7",
                    color: "#15803d",
                    fontWeight: 700,
                    mb: 0.5,
                  }}
                />
                <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                  9
                </Typography>
              </Box> */}
            </Box>

            <Divider sx={{ borderColor: "#f1f5f9", mb: 2.5 }} />

            {/* Route */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 3,
              }}
            >
              <Box>
                <Stack direction="row" spacing={1.5}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      pt: 0.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: 11,
                        height: 11,
                        border: "3px solid #10b981",
                        borderRadius: "50%",
                      }}
                    />
                    <Box
                      sx={{
                        width: 2,
                        height: 35,
                        borderLeft: "2px dashed #cbd5e1",
                      }}
                    />
                    <MapPin size={17} color="#ef4444" />
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ mb: 2 }}>
                      <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                        PICKUP LOCATION
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 700,
                          color: "#0f172a",
                          fontSize: 14,
                          mt: 0.4,
                        }}
                      >
                        {ride.pickupLocation.address}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                        DROP LOCATION
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 700,
                          color: "#0f172a",
                          fontSize: 14,
                          mt: 0.4,
                        }}
                      >
                        {ride.dropLocation.address}
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Box>

              {/* Ride details */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 2,
                  alignContent: "center",
                }}
              >
                <Box>
                  <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{ alignItems: "center" }}
                  >
                    <CalendarDays size={15} color="#64748b" />
                    <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                      DATE
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontSize: 13, fontWeight: 600, mt: 0.5 }}>
                    {new Date(ride.createdAt).toLocaleString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </Typography>
                </Box>

                <Box>
                  <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{ alignItems: "center" }}
                  >
                    <Clock size={15} color="#64748b" />
                    <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                      TIME
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontSize: 13, fontWeight: 600, mt: 0.5 }}>
                    {new Date(ride.createdAt).toLocaleString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    })}
                  </Typography>
                </Box>

                <Box>
                  <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{ alignItems: "center" }}
                  >
                    <Route size={15} color="#64748b" />
                    <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                      DISTANCE
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontSize: 13, fontWeight: 600, mt: 0.5 }}>
                    {Number(ride.distance).toFixed(2)} km
                  </Typography>
                </Box>

                <Box>
                  <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{ alignItems: "center" }}
                  >
                    <Users size={15} color="#64748b" />
                    <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                      PASSENGERS
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontSize: 13, fontWeight: 600, mt: 0.5 }}>
                    {ride.seatsRequested}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Divider sx={{ borderColor: "#f1f5f9", my: 2.5 }} />

            {/* Bottom */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", sm: "center" },
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
              }}
            >
              <Box>
                <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                  ESTIMATED FARE
                </Typography>

                <Typography
                  sx={{
                    fontSize: 23,
                    fontWeight: 800,
                    color: "#059669",
                  }}
                >
                  ₹ {ride.fare}
                </Typography>
              </Box>

              {/* <Box>
                <Button
                  variant="contained"
                  // disabled={accepted}
                  onClick={() => handleAccept(ride._id)}
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                    borderRadius: 2,
                    marginRight: 1,
                    bgcolor: true ? "#d1fae5" : "#059669",
                    color: true ? "#047857" : "#fff",
                    textTransform: "none",
                    fontWeight: 700,
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#047857",
                      boxShadow: "none",
                    },
                    "&.Mui-disabled": {
                      bgcolor: "#d1fae5",
                      color: "#047857",
                    },
                  }}
                >
                  Accept Request <CheckCircle2 size={17} className="ms-2" />
                </Button>
                <Button
                  variant="contained"
                  // disabled={accepted}
                  onClick={() => handleReject(ride._id)}
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                    borderRadius: 2,
                    bgcolor: "#f5bfc4",
                    color: "#c20619",
                    textTransform: "none",
                    fontWeight: 700,
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#c20619",
                      boxShadow: "none",
                    },
                    "&.Mui-disabled": {
                      bgcolor: "#d1fae5",
                      color: "#047857",
                    },
                  }}
                >
                  Reject Request
                  <CircleX size={17} className="ms-2" />
                </Button>
              </Box> */}

              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {/* View Location Button */}
{ride.status === "accepted" && (
  <Button
    variant="contained"
    onClick={() =>
      navigate(`/driver/active-ride/${ride.booking?._id}`)
    }
    startIcon={<MapPin size={17} />}
    sx={{
      borderRadius: 2,
      bgcolor: "#2563eb",
      color: "#fff",
      textTransform: "none",
      fontWeight: 700,
      boxShadow: "none",
      "&:hover": {
        bgcolor: "#1d4ed8",
        boxShadow: "none",
      },
    }}
  >
    View Location
  </Button>
)}
                {/* Accept Button */}
                <Button
                  variant="contained"
                  disabled={isLoading || ride.status !== "pending"}
                  onClick={() => handleAccept(ride._id)}
                  sx={{
                    mr: 1,
                    borderRadius: 2,
                    bgcolor: "#059669",
                    color: "#fff",
                    textTransform: "none",
                    fontWeight: 700,
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#047857",
                      boxShadow: "none",
                    },
                    "&.Mui-disabled": {
                      bgcolor:
                        ride.status === "accepted" ? "#d1fae5" : "#e5e7eb",
                      color: ride.status === "accepted" ? "#047857" : "#9ca3af",
                    },
                  }}
                >
                  {isLoading && ride.status === "pending" ? (
                    <CircularProgress size={18} color="inherit" />
                  ) : ride.status === "accepted" ? (
                    <>
                       Accepted <CheckCircle2 size={17} className="ms-2" />
                    </>
                  ) : (
                    <>
                      Accept Request <CheckCircle2 size={17} className="ms-2" />
                    </>
                  )}
                </Button>

                {/* Reject Button */}
                <Button
                  variant="contained"
                  disabled={isLoading || ride.status !== "pending"}
                  onClick={() => handleReject(ride._id)}
                  sx={{
                    borderRadius: 2,
                    bgcolor: "#dc2626",
                    color: "#fff",
                    textTransform: "none",
                    fontWeight: 700,
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#b91c1c",
                      boxShadow: "none",
                    },
                    "&.Mui-disabled": {
                      bgcolor:
                        ride.status === "rejected" ? "#fee2e2" : "#e5e7eb",
                      color: ride.status === "rejected" ? "#b91c1c" : "#9ca3af",
                    },
                  }}
                >
                  {isLoading && ride.status === "pending" ? (
                    <CircularProgress size={18} color="inherit" />
                  ) : ride.status === "rejected" ? (
                    <>
                      Rejected <CircleX size={17} className="ms-2" />
                    </>
                  ) : (
                    <>
                      Reject Request <CircleX size={17} className="ms-2" />
                    </>
                  )}
                </Button>
              </Box>
            </Box>
          </Paper>
        ))}

        {rideRequests.length === 0 && (
          <Paper
            elevation={0}
            sx={{
              p: 6,
              textAlign: "center",
              border: "1px dashed #cbd5e1",
              borderRadius: 3,
            }}
          >
            <Search size={35} color="#94a3b8" />

            <Typography sx={{ fontWeight: 700, mt: 2 }}>
              No ride requests found
            </Typography>

            <Typography sx={{ color: "#64748b", fontSize: 13, mt: 0.5 }}>
              Try changing your search or match score filter.
            </Typography>

            <Button
              // onClick={() => {
              //   setSearch("");
              //   setMinMatch("all");
              // }}
              sx={{ mt: 2, color: "#059669", textTransform: "none" }}
            >
              Clear Filters
            </Button>
          </Paper>
        )}
      </Stack>
    </Box>
  );
};

export default RideRequests;
