
import { useMemo, useState } from "react";

import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  Paper,
  Divider,
  Stack,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";

import {
  Search,
  MapPin,
  CalendarDays,
  Clock,
  Users,
  IndianRupee,
  ArrowRight,
  Navigation,
  Star,
  Route,
  CheckCircle2,
  SlidersHorizontal,
  CarFront,
} from "lucide-react";

interface RideRequest {
  id: string;
  passenger: string;
  initials: string;
  rating: number;
  totalRides: number;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  distance: string;
  duration: string;
  fare: number;
  seats: number;
  match: number;
  type: string;
}

const initialRequests: RideRequest[] = [
  {
    id: "REQ-1001",
    passenger: "Priya Das",
    initials: "PD",
    rating: 4.9,
    totalRides: 32,
    pickup: "Salt Lake Sector V",
    destination: "Park Street",
    date: "19 Nov 2026",
    time: "09:30 AM",
    distance: "8.5 km",
    duration: "25 min",
    fare: 120,
    seats: 1,
    match: 96,
    type: "Daily commute",
  },
  {
    id: "REQ-1002",
    passenger: "Amit Roy",
    initials: "AR",
    rating: 4.8,
    totalRides: 18,
    pickup: "New Town Action Area I",
    destination: "Esplanade",
    date: "19 Nov 2026",
    time: "10:15 AM",
    distance: "12.4 km",
    duration: "35 min",
    fare: 180,
    seats: 1,
    match: 91,
    type: "Office commute",
  },
  {
    id: "REQ-1003",
    passenger: "Sneha Paul",
    initials: "SP",
    rating: 4.7,
    totalRides: 24,
    pickup: "Howrah Station",
    destination: "Sealdah",
    date: "19 Nov 2026",
    time: "11:00 AM",
    distance: "6.2 km",
    duration: "20 min",
    fare: 95,
    seats: 1,
    match: 88,
    type: "One-way ride",
  },
  {
    id: "REQ-1004",
    passenger: "Rahul Sen",
    initials: "RS",
    rating: 5.0,
    totalRides: 45,
    pickup: "Garia",
    destination: "Jadavpur University",
    date: "19 Nov 2026",
    time: "12:30 PM",
    distance: "5.8 km",
    duration: "18 min",
    fare: 85,
    seats: 1,
    match: 84,
    type: "Daily commute",
  },
  {
    id: "REQ-1005",
    passenger: "Ananya Roy",
    initials: "AR",
    rating: 4.9,
    totalRides: 29,
    pickup: "Dum Dum",
    destination: "City Centre 1",
    date: "19 Nov 2026",
    time: "01:00 PM",
    distance: "9.7 km",
    duration: "28 min",
    fare: 140,
    seats: 1,
    match: 79,
    type: "One-way ride",
  },
];

const RideRequests = () => {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("match");
  const [minMatch, setMinMatch] = useState("all");
  const [acceptedIds, setAcceptedIds] = useState<string[]>([]);

  const filteredRequests = useMemo(() => {
    let result = requests.filter((ride) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        ride.passenger.toLowerCase().includes(searchValue) ||
        ride.pickup.toLowerCase().includes(searchValue) ||
        ride.destination.toLowerCase().includes(searchValue);

      const matchesScore =
        minMatch === "all" ||
        ride.match >= Number(minMatch);

      return matchesSearch && matchesScore;
    });

    if (sortBy === "fare") {
      result = [...result].sort((a, b) => b.fare - a.fare);
    } else if (sortBy === "distance") {
      result = [...result].sort(
        (a, b) =>
          parseFloat(a.distance) - parseFloat(b.distance)
      );
    } else {
      result = [...result].sort(
        (a, b) => b.match - a.match
      );
    }

    return result;
  }, [requests, search, sortBy, minMatch]);

  const handleAccept = (id: string) => {
    setAcceptedIds((prev) => [...prev, id]);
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

        <Chip
          icon={<Navigation size={15} />}
          label="Kolkata, West Bengal"
          sx={{
            bgcolor: "#ecfdf5",
            color: "#059669",
            fontWeight: 600,
            borderRadius: 2,
            height: 36,
          }}
        />
      </Box>

      {/* Summary cards */}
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
        {[
          {
            label: "Available Requests",
            value: requests.length,
            icon: <CarFront size={21} />,
            color: "#059669",
            bg: "#ecfdf5",
          },
          {
            label: "Best Route Match",
            value: `${Math.max(...requests.map((r) => r.match))}%`,
            icon: <Route size={21} />,
            color: "#2563eb",
            bg: "#eff6ff",
          },
          {
            label: "Accepted Requests",
            value: acceptedIds.length,
            icon: <CheckCircle2 size={21} />,
            color: "#7c3aed",
            bg: "#f5f3ff",
          },
          {
            label: "Potential Earnings",
            value: `₹${requests
              .filter((r) => !acceptedIds.includes(r.id))
              .reduce((sum, r) => sum + r.fare, 0)}`,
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
      </Box>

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
            Salt Lake Sector V → Park Street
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

          <FormControl
            size="small"
            sx={{ minWidth: { xs: "100%", md: 175 } }}
          >
            <Select
              value={minMatch}
              onChange={(e) => setMinMatch(e.target.value)}
              displayEmpty
              sx={{ borderRadius: 2 }}
            >
              <MenuItem value="all">All Match Scores</MenuItem>
              <MenuItem value="90">90% and above</MenuItem>
              <MenuItem value="80">80% and above</MenuItem>
              <MenuItem value="70">70% and above</MenuItem>
            </Select>
          </FormControl>

          <FormControl
            size="small"
            sx={{ minWidth: { xs: "100%", md: 175 } }}
          >
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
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
          {filteredRequests.length} requests found
        </Typography>
      </Box>

      {/* Ride request cards */}
      <Stack spacing={2.5}>
        {filteredRequests.map((ride) => {
          const accepted = acceptedIds.includes(ride.id);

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
                    {ride.initials}
                  </Avatar>

                  <Box>
                    <Typography sx={{ fontWeight: 700, color: "#0f172a" }}>
                      {ride.passenger}
                    </Typography>

                    <Stack direction="row" spacing={1} sx={{alignItems: "center"}}>
                      <Star size={13} fill="#f59e0b" color="#f59e0b" />
                      <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                        {ride.rating} · {ride.totalRides} rides
                      </Typography>
                    </Stack>
                  </Box>
                </Box>

                <Box sx={{ textAlign: "right" }}>
                  <Chip
                    label={`${ride.match}% Match`}
                    size="small"
                    sx={{
                      bgcolor: "#dcfce7",
                      color: "#15803d",
                      fontWeight: 700,
                      mb: 0.5,
                    }}
                  />
                  <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                    {ride.id}
                  </Typography>
                </Box>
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
                          {ride.pickup}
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
                          {ride.destination}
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
                        PASSENGERS
                      </Typography>
                    </Stack>
                    <Typography sx={{ fontSize: 13, fontWeight: 600, mt: 0.5 }}>
                      {ride.seats} seat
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
                    ₹{ride.fare}
                  </Typography>

                  <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                    {ride.type}
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  disabled={accepted}
                  onClick={() => handleAccept(ride.id)}
                  endIcon={
                    accepted ? (
                      <CheckCircle2 size={17} />
                    ) : (
                      <ArrowRight size={17} />
                    )
                  }
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                    px: 3,
                    py: 1.2,
                    borderRadius: 2,
                    bgcolor: accepted ? "#d1fae5" : "#059669",
                    color: accepted ? "#047857" : "#fff",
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
                  {accepted ? "Request Accepted" : "Accept Request"}
                </Button>
              </Box>
            </Paper>
          );
        })}

        {filteredRequests.length === 0 && (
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
              onClick={() => {
                setSearch("");
                setMinMatch("all");
              }}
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
