
import { useMemo, useState } from "react";

import {
  Box,
  Typography,
  Paper,
  Button,
  Chip,
  Avatar,
  Stack,
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import {
  Search,
  MapPin,
  CalendarDays,
  Clock,
  Route,
  Users,
  IndianRupee,
  Phone,
  Eye,
  Play,
  CheckCircle2,
  XCircle,
  CarFront,
  Star,
  Navigation,
} from "lucide-react";

type RideStatus = "Upcoming" | "Ongoing" | "Completed" | "Cancelled";

interface Ride {
  id: string;
  passenger: string;
  initials: string;
  phone: string;
  rating: number;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  distance: string;
  duration: string;
  fare: number;
  seats: number;
  status: RideStatus;
}

const initialRides: Ride[] = [
  {
    id: "RIDE-1001",
    passenger: "Priya Das",
    initials: "PD",
    phone: "9876543210",
    rating: 4.9,
    pickup: "Salt Lake Sector V",
    destination: "Park Street",
    date: "20 Nov 2026",
    time: "09:30 AM",
    distance: "8.5 km",
    duration: "25 min",
    fare: 120,
    seats: 1,
    status: "Upcoming",
  },
  {
    id: "RIDE-1002",
    passenger: "Amit Roy",
    initials: "AR",
    phone: "9876543211",
    rating: 4.8,
    pickup: "New Town Action Area I",
    destination: "Esplanade",
    date: "20 Nov 2026",
    time: "10:15 AM",
    distance: "12.4 km",
    duration: "35 min",
    fare: 180,
    seats: 1,
    status: "Upcoming",
  },
  {
    id: "RIDE-1003",
    passenger: "Sneha Paul",
    initials: "SP",
    phone: "9876543212",
    rating: 4.7,
    pickup: "Howrah Station",
    destination: "Sealdah",
    date: "19 Nov 2026",
    time: "11:00 AM",
    distance: "6.2 km",
    duration: "20 min",
    fare: 95,
    seats: 1,
    status: "Ongoing",
  },
  {
    id: "RIDE-1004",
    passenger: "Rahul Sen",
    initials: "RS",
    phone: "9876543213",
    rating: 5.0,
    pickup: "Garia",
    destination: "Jadavpur University",
    date: "18 Nov 2026",
    time: "12:30 PM",
    distance: "5.8 km",
    duration: "18 min",
    fare: 85,
    seats: 1,
    status: "Completed",
  },
  {
    id: "RIDE-1005",
    passenger: "Ananya Roy",
    initials: "AR",
    phone: "9876543214",
    rating: 4.9,
    pickup: "Dum Dum",
    destination: "City Centre 1",
    date: "17 Nov 2026",
    time: "01:00 PM",
    distance: "9.7 km",
    duration: "28 min",
    fare: 140,
    seats: 1,
    status: "Completed",
  },
  {
    id: "RIDE-1006",
    passenger: "Moumita Roy",
    initials: "MR",
    phone: "9876543215",
    rating: 4.6,
    pickup: "Behala",
    destination: "Alipore",
    date: "16 Nov 2026",
    time: "04:00 PM",
    distance: "7.2 km",
    duration: "22 min",
    fare: 110,
    seats: 1,
    status: "Cancelled",
  },
];

const statusStyles: Record<
  RideStatus,
  { bg: string; color: string }
> = {
  Upcoming: { bg: "#eff6ff", color: "#2563eb" },
  Ongoing: { bg: "#fff7ed", color: "#ea580c" },
  Completed: { bg: "#ecfdf5", color: "#059669" },
  Cancelled: { bg: "#fef2f2", color: "#dc2626" },
};

const MyRides = () => {
  const [rides, setRides] = useState<Ride[]>(initialRides);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);

  const counts = {
    All: rides.length,
    Upcoming: rides.filter((r) => r.status === "Upcoming").length,
    Ongoing: rides.filter((r) => r.status === "Ongoing").length,
    Completed: rides.filter((r) => r.status === "Completed").length,
    Cancelled: rides.filter((r) => r.status === "Cancelled").length,
  };

  const completedEarnings = rides
    .filter((r) => r.status === "Completed")
    .reduce((total, ride) => total + ride.fare, 0);

  const filteredRides = useMemo(() => {
    return rides.filter((ride) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        ride.id.toLowerCase().includes(searchValue) ||
        ride.passenger.toLowerCase().includes(searchValue) ||
        ride.pickup.toLowerCase().includes(searchValue) ||
        ride.destination.toLowerCase().includes(searchValue);

      const matchesStatus =
        filter === "All" || ride.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [rides, search, filter]);

  const updateStatus = (id: string, status: RideStatus) => {
    setRides((prev) =>
      prev.map((ride) =>
        ride.id === id ? { ...ride, status } : ride
      )
    );

    setSelectedRide((prev) =>
      prev?.id === id ? { ...prev, status } : prev
    );
  };

  const statCards = [
    {
      title: "Total Rides",
      value: rides.length,
      icon: <CarFront size={21} />,
      color: "#059669",
      bg: "#ecfdf5",
    },
    {
      title: "Upcoming Rides",
      value: counts.Upcoming,
      icon: <CalendarDays size={21} />,
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      title: "Ongoing Rides",
      value: counts.Ongoing,
      icon: <Navigation size={21} />,
      color: "#ea580c",
      bg: "#fff7ed",
    },
    {
      title: "Completed Earnings",
      value: `₹${completedEarnings}`,
      icon: <IndianRupee size={21} />,
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
  ];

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
            My Rides
          </Typography>

          <Typography sx={{ color: "#64748b", fontSize: 14, mt: 0.5 }}>
            Manage your accepted rides and track your trips.
          </Typography>
        </Box> */}

        <Chip
          icon={<CheckCircle2 size={15} />}
          label="Driver Account Active"
          sx={{
            bgcolor: "#ecfdf5",
            color: "#059669",
            fontWeight: 600,
            borderRadius: 2,
            height: 36,
          }}
        />
      </Box>

      {/* Statistics */}
      <Box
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
        {statCards.map((item) => (
          <Paper
            key={item.title}
            elevation={0}
            sx={{
              p: 2.2,
              border: "1px solid #e2e8f0",
              borderRadius: 3,
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 2,
                bgcolor: item.bg,
                color: item.color,
                mb: 2,
              }}
            >
              {item.icon}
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
              {item.title}
            </Typography>
          </Paper>
        ))}
      </Box>

      {/* Ride status filters */}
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
            gap: 1,
            overflowX: "auto",
            pb: 1,
            mb: 2,
            "&::-webkit-scrollbar": { display: "none" },
            scrollbarWidth: "none",
          }}
        >
          {(
            ["All", "Upcoming", "Ongoing", "Completed", "Cancelled"] as const
          ).map((status) => (
            <Button
              key={status}
              onClick={() => setFilter(status)}
              sx={{
                flexShrink: 0,
                textTransform: "none",
                borderRadius: 2,
                px: 2,
                bgcolor: filter === status ? "#059669" : "#f1f5f9",
                color: filter === status ? "#fff" : "#64748b",
                fontWeight: 600,
                "&:hover": {
                  bgcolor: filter === status ? "#047857" : "#e2e8f0",
                },
              }}
            >
              {status} ({counts[status]})
            </Button>
          ))}
        </Box>

        <TextField
          fullWidth
          size="small"
          placeholder="Search by ride ID, passenger or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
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
      </Paper>

      {/* Rides heading */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography sx={{ fontSize: 18, fontWeight: 800, color: "#0f172a" }}>
          {filter === "All" ? "All Rides" : `${filter} Rides`}
        </Typography>

        <Typography sx={{ fontSize: 13, color: "#64748b" }}>
          {filteredRides.length} rides found
        </Typography>
      </Box>

      {/* Ride cards */}
      <Stack spacing={2.5}>
        {filteredRides.map((ride) => {
          const style = statusStyles[ride.status];

          return (
            <Paper
              key={ride.id}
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
              {/* Passenger details */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 2,
                  flexWrap: "wrap",
                  mb: 2,
                }}
              >
                <Stack direction="row" spacing={1.5} sx={{alignItems: "center"}}>
                  <Avatar
                    sx={{
                      bgcolor: "#d1fae5",
                      color: "#047857",
                      fontWeight: 700,
                    }}
                  >
                    {ride.initials}
                  </Avatar>

                  <Box>
                    <Typography sx={{ fontWeight: 700, color: "#0f172a" }}>
                      {ride.passenger}
                    </Typography>

                    <Stack direction="row" spacing={0.7} sx={{alignItems: "center"}}>
                      <Star size={13} fill="#f59e0b" color="#f59e0b" />
                      <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                        {ride.rating} Passenger Rating
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>

                <Box sx={{ textAlign: "right" }}>
                  <Chip
                    label={ride.status}
                    size="small"
                    sx={{
                      bgcolor: style.bg,
                      color: style.color,
                      fontWeight: 700,
                    }}
                  />

                  <Typography sx={{ fontSize: 11, color: "#94a3b8", mt: 0.5 }}>
                    {ride.id}
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ borderColor: "#f1f5f9", mb: 2.5 }} />

              {/* Route details */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 3,
                }}
              >
                <Stack direction="row" spacing={1.5}>
                  <Stack sx={{alignItems: "center", pt: 0.5 }}>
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
                        height: 34,
                        borderLeft: "2px dashed #cbd5e1",
                      }}
                    />
                    <MapPin size={17} color="#ef4444" />
                  </Stack>

                  <Box>
                    <Box sx={{ mb: 2 }}>
                      <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                        PICKUP LOCATION
                      </Typography>
                      <Typography sx={{ fontSize: 14, fontWeight: 700, mt: 0.4 }}>
                        {ride.pickup}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                        DROP LOCATION
                      </Typography>
                      <Typography sx={{ fontSize: 14, fontWeight: 700, mt: 0.4 }}>
                        {ride.destination}
                      </Typography>
                    </Box>
                  </Box>
                </Stack>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 2,
                    alignContent: "center",
                  }}
                >
                  <Box>
                    <Stack direction="row" spacing={0.8} sx={{alignItems: "center"}}>
                      <CalendarDays size={15} color="#64748b" />
                      <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                        DATE
                      </Typography>
                    </Stack>
                    <Typography sx={{ fontSize: 13, fontWeight: 600, mt: 0.5 }}>
                      {ride.date}
                    </Typography>
                  </Box>

                  <Box>
                    <Stack direction="row" spacing={0.8} sx={{alignItems: "center"}}>
                      <Clock size={15} color="#64748b" />
                      <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                        TIME
                      </Typography>
                    </Stack>
                    <Typography sx={{ fontSize: 13, fontWeight: 600, mt: 0.5 }}>
                      {ride.time}
                    </Typography>
                  </Box>

                  <Box>
                    <Stack direction="row" spacing={0.8} sx={{alignItems: "center"}}>
                      <Route size={15} color="#64748b" />
                      <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                        DISTANCE
                      </Typography>
                    </Stack>
                    <Typography sx={{ fontSize: 13, fontWeight: 600, mt: 0.5 }}>
                      {ride.distance} · {ride.duration}
                    </Typography>
                  </Box>

                  <Box>
                    <Stack direction="row" spacing={0.8} sx={{alignItems: "center"}}>
                      <Users size={15} color="#64748b" />
                      <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                        SEATS
                      </Typography>
                    </Stack>
                    <Typography sx={{ fontSize: 13, fontWeight: 600, mt: 0.5 }}>
                      {ride.seats} seat
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Divider sx={{ borderColor: "#f1f5f9", my: 2.5 }} />

              {/* Fare and actions */}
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
                    RIDE FARE
                  </Typography>

                  <Typography
                    sx={{ fontSize: 23, fontWeight: 800, color: "#059669" }}
                  >
                    ₹{ride.fare}
                  </Typography>
                </Box>

                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ width: { xs: "100%", sm: "auto" } }}
                >
                  <Button
                    variant="outlined"
                    startIcon={<Eye size={16} />}
                    onClick={() => setSelectedRide(ride)}
                    sx={{
                      flex: { xs: 1, sm: "initial" },
                      borderColor: "#cbd5e1",
                      color: "#475569",
                      borderRadius: 2,
                      textTransform: "none",
                    }}
                  >
                    Details
                  </Button>

                  {ride.status === "Upcoming" && (
                    <Button
                      variant="contained"
                      startIcon={<Play size={16} />}
                      onClick={() => updateStatus(ride.id, "Ongoing")}
                      sx={{
                        flex: { xs: 1, sm: "initial" },
                        bgcolor: "#059669",
                        borderRadius: 2,
                        textTransform: "none",
                        boxShadow: "none",
                        "&:hover": { bgcolor: "#047857", boxShadow: "none" },
                      }}
                    >
                      Start Ride
                    </Button>
                  )}

                  {ride.status === "Ongoing" && (
                    <Button
                      variant="contained"
                      startIcon={<CheckCircle2 size={16} />}
                      onClick={() => updateStatus(ride.id, "Completed")}
                      sx={{
                        flex: { xs: 1, sm: "initial" },
                        bgcolor: "#059669",
                        borderRadius: 2,
                        textTransform: "none",
                        boxShadow: "none",
                        "&:hover": { bgcolor: "#047857", boxShadow: "none" },
                      }}
                    >
                      Complete Ride
                    </Button>
                  )}
                </Stack>
              </Box>
            </Paper>
          );
        })}

        {filteredRides.length === 0 && (
          <Paper
            elevation={0}
            sx={{
              p: 6,
              textAlign: "center",
              border: "1px dashed #cbd5e1",
              borderRadius: 3,
            }}
          >
            <CarFront size={38} color="#94a3b8" />

            <Typography sx={{ fontWeight: 700, mt: 2 }}>
              No rides found
            </Typography>

            <Typography sx={{ fontSize: 13, color: "#64748b", mt: 0.5 }}>
              There are no rides matching your current filters.
            </Typography>

            <Button
              onClick={() => {
                setSearch("");
                setFilter("All");
              }}
              sx={{ mt: 2, color: "#059669", textTransform: "none" }}
            >
              Clear Filters
            </Button>
          </Paper>
        )}
      </Stack>

      {/* Ride details dialog */}
      <Dialog
        open={Boolean(selectedRide)}
        onClose={() => setSelectedRide(null)}
        fullWidth
        maxWidth="sm"
      >
        {selectedRide && (
          <>
            <DialogTitle
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontWeight: 800,
              }}
            >
              Ride Details
              <Chip
                label={selectedRide.status}
                size="small"
                sx={{
                  bgcolor: statusStyles[selectedRide.status].bg,
                  color: statusStyles[selectedRide.status].color,
                  fontWeight: 700,
                }}
              />
            </DialogTitle>

            <DialogContent dividers>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
                <Avatar sx={{ bgcolor: "#d1fae5", color: "#047857" }}>
                  {selectedRide.initials}
                </Avatar>

                <Box>
                  <Typography sx={{ fontWeight: 700 }}>
                    {selectedRide.passenger}
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                    Passenger · {selectedRide.rating} rating
                  </Typography>
                </Box>
              </Box>

              <Typography sx={{ fontSize: 12, color: "#64748b", mb: 1 }}>
                RIDE ID: {selectedRide.id}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Stack spacing={2}>
                <Box>
                  <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                    PICKUP
                  </Typography>
                  <Typography sx={{ fontWeight: 600 }}>
                    {selectedRide.pickup}
                  </Typography>
                </Box>

                <Box>
                  <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                    DESTINATION
                  </Typography>
                  <Typography sx={{ fontWeight: 600 }}>
                    {selectedRide.destination}
                  </Typography>
                </Box>

                <Box>
                  <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                    SCHEDULE
                  </Typography>
                  <Typography sx={{ fontWeight: 600 }}>
                    {selectedRide.date} · {selectedRide.time}
                  </Typography>
                </Box>

                <Box>
                  <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                    DISTANCE AND DURATION
                  </Typography>
                  <Typography sx={{ fontWeight: 600 }}>
                    {selectedRide.distance} · {selectedRide.duration}
                  </Typography>
                </Box>

                <Box>
                  <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                    PASSENGER CONTACT
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{alignItems: "center"}}>
                    <Phone size={15} color="#059669" />
                    <Typography sx={{ fontWeight: 600 }}>
                      {selectedRide.phone}
                    </Typography>
                  </Stack>
                </Box>

                <Box>
                  <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                    TOTAL FARE
                  </Typography>
                  <Typography sx={{ fontSize: 22, fontWeight: 800, color: "#059669" }}>
                    ₹{selectedRide.fare}
                  </Typography>
                </Box>
              </Stack>
            </DialogContent>

            <DialogActions sx={{ p: 2 }}>
              <Button
                onClick={() => setSelectedRide(null)}
                sx={{ color: "#64748b", textTransform: "none" }}
              >
                Close
              </Button>

              {selectedRide.status === "Upcoming" && (
                <Button
                  variant="contained"
                  onClick={() => updateStatus(selectedRide.id, "Ongoing")}
                  sx={{
                    bgcolor: "#059669",
                    textTransform: "none",
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#047857", boxShadow: "none" },
                  }}
                >
                  Start Ride
                </Button>
              )}

              {selectedRide.status === "Ongoing" && (
                <Button
                  variant="contained"
                  onClick={() => updateStatus(selectedRide.id, "Completed")}
                  sx={{
                    bgcolor: "#059669",
                    textTransform: "none",
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#047857", boxShadow: "none" },
                  }}
                >
                  Complete Ride
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default MyRides;
