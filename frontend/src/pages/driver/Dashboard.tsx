import { useState } from "react";

import {
  Box,
  Paper,
  Typography,
  Stack,
  Grid,
  Button,
  Avatar,
  Chip,
  Divider,
  Switch,
  FormControlLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import {
  Wallet,
  CarFront,
  Star,
  MapPin,
  CalendarDays,
  ArrowUpRight,
  CheckCircle,
  Navigation,
  Users,
  IndianRupee,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import {
  handleCloseDialog,
  handleOpenDialog,
  setTotalSeats,
  updateAvailabilityThunk,
} from "../../store/slice/driver.slice";
import { toast } from "sonner";

interface Ride {
  id: string;
  rider: string;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  fare: number;
  status: "Upcoming" | "Completed" | "Pending";
}

const initialRides: Ride[] = [
  {
    id: "RD-1001",
    rider: "Priya Das",
    pickup: "Salt Lake",
    destination: "Park Street",
    date: "19 Nov 2026",
    time: "10:30 AM",
    fare: 250,
    status: "Upcoming",
  },
  {
    id: "RD-1002",
    rider: "Amit Roy",
    pickup: "Howrah",
    destination: "Esplanade",
    date: "19 Nov 2026",
    time: "12:00 PM",
    fare: 180,
    status: "Upcoming",
  },
  {
    id: "RD-1003",
    rider: "Sneha Paul",
    pickup: "Dum Dum",
    destination: "Sealdah",
    date: "18 Nov 2026",
    time: "09:00 AM",
    fare: 150,
    status: "Completed",
  },
  {
    id: "RD-1004",
    rider: "Arjun Das",
    pickup: "New Town",
    destination: "Howrah",
    date: "18 Nov 2026",
    time: "04:30 PM",
    fare: 320,
    status: "Completed",
  },
];

const StatCard = ({
  title,
  value,
  // subtitle,
  icon,
  color,
  bg,
  // trend,
}: {
  title: string;
  value: string;
  // subtitle: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  // trend?: string;
}) => (
  <Paper
    elevation={0}
    sx={{
      p: 2.5,
      border: "1px solid #E5E7EB",
      borderRadius: 3,
      height: "100%",
    }}
  >
    <Stack
      direction="row"
      sx={{ justifyContent: "space-between", alignItems: "center" }}
    >
      <Typography sx={{ fontSize: 13, color: "#64748B", fontWeight: 500 }}>
        {title}
      </Typography>

      <Box
        sx={{
          p: 1.2,
          borderRadius: 2,
          backgroundColor: bg,
          color,
          display: "flex",
        }}
      >
        {icon}
      </Box>
    </Stack>

    <Typography sx={{ mt: 2, fontSize: 27, fontWeight: 700, color: "#111827" }}>
      {value}
    </Typography>

    <Stack direction="row" sx={{ mt: 1, alignItems: "center" }}>
      {/* {trend && <TrendingUp size={14} color="#059669" />} */}

      {/* <Typography sx={{ fontSize: 11, color: trend ? "#059669" : "#94A3B8" }}>
        {trend || subtitle}
      </Typography> */}
    </Stack>
  </Paper>
);

const Dashboard = () => {
  
  const [rides] = useState<Ride[]>(initialRides);

  const upcomingRides = rides.filter((ride) => ride.status === "Upcoming");
  const completedRides = rides.filter((ride) => ride.status === "Completed");

  const totalEarnings = completedRides.reduce(
    (total, ride) => total + ride.fare,
    0,
  );

  const dispatch = useAppDispatch();

  const { isOnline, totalSeats, dialog } = useAppSelector(
    (state) => state.driver,
  );

  const handleOnlineChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      dispatch(handleOpenDialog());
    } else {
      // Dispatch offline API thunk here
    }
  };

  const handleGoOnline = async () => {
  try {
    const position = await new Promise<GeolocationPosition>(
      (resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          resolve,
          reject,
          {
            enableHighAccuracy: true,
            timeout: 30000,
            maximumAge: 0,
          }
        );
      }
    );

    console.log("Latitude:", position.coords.latitude);
    console.log("Longitude:", position.coords.longitude);
    console.log("Accuracy:", position.coords.accuracy, "meters");

    const coordinates = [
      position.coords.longitude,
      position.coords.latitude,
    ];

    const response = await dispatch(
      updateAvailabilityThunk({
        coordinates,
        totalSeats,
        isAvailable: true,
      })
    ).unwrap();

    if(response.success) {
      dispatch(handleCloseDialog());
      toast.success(response.message)
    }
    
  } catch (error) {
    console.error("Failed to go online:", error);
    // toast.error(error.message)
  }
};


  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        mt: "45px",
        // ml: "260px"
      }}
    >
      {/* Driver Profile and Online Status */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 3 },
          mb: 3,
          borderRadius: 3,
          background: "linear-gradient(110deg, #064E3B, #059669)",
          color: "#FFFFFF",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{ justifyContent: "space-between", alignItems: "center" }}
          spacing={2}
        >
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Avatar
              sx={{
                width: 58,
                height: 58,
                bgcolor: "#D1FAE5",
                color: "#065F46",
                fontSize: 23,
                fontWeight: 700,
              }}
            >
              R
            </Avatar>

            <Box>
              <Typography sx={{ fontSize: 19, fontWeight: 700 }}>
                Rahul Sharma
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", mt: 0.5 }}
              >
                <CheckCircle size={14} color="#A7F3D0" />

                <Typography sx={{ fontSize: 12, color: "#D1FAE5" }}>
                  Verified Driver
                </Typography>

                <Typography sx={{ color: "#A7F3D0" }}>•</Typography>

                <Typography sx={{ fontSize: 12, color: "#D1FAE5" }}>
                  Driver ID: DR-1001
                </Typography>
              </Stack>
            </Box>
          </Stack>

          {/* <Box
            sx={{
              px: 2,
              py: 1.2,
              borderRadius: 2,
              backgroundColor: "rgba(255,255,255,0.12)",
              width: { xs: "100%", sm: "auto" },
            }}
          >
            <FormControlLabel
              control={
                <Switch
                  checked={isOnline}
                  onChange={(e) => setIsOnline(e.target.checked)}
                  color="success"
                />
              }
              label={
                <Typography
                  sx={{ fontSize: 13, color: "#FFFFFF", fontWeight: 600 }}
                >
                  {isOnline ? "You're Online" : "You're Offline"}
                </Typography>
              }
              sx={{ m: 0 }}
            />
          </Box> */}

          {/* Go Online Button */}
          <button onClick={() => dispatch(handleOpenDialog())}>
            <Box
              sx={{
                px: 2,
                py: 1.2,
                borderRadius: 2,
                backgroundColor: "rgba(255,255,255,0.12)",
                width: { xs: "100%", sm: "auto" },
              }}
            >
              <FormControlLabel
                control={
                  <Switch
                    checked={isOnline}
                    onChange={handleOnlineChange}
                    color="success"
                          
                  />
                }
                label={
                  <Typography
                    sx={{ fontSize: 13, color: "#FFFFFF", fontWeight: 600 }}
                  >
                    {isOnline ? "You're Online" : "You're Offline"}
                  </Typography>
                }
                sx={{ m: 0 }}
              />
            </Box>
          </button>
        </Stack>

        {dialog.driverAvailableDialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
              <h2 className="mb-2 text-lg font-bold text-slate-900">
                Go Online
              </h2>

              <p className="mb-4 text-sm text-slate-500">
                Select available passenger seats
              </p>

              <select
                value={totalSeats}
                onChange={(e) =>
                  dispatch(setTotalSeats(Number(e.target.value)))
                }
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-slate-800"
              >
                {[1, 2, 3, 4, 5, 6].map((seat) => (
                  <option key={seat} value={seat}>
                    {seat} {seat === 1 ? "Seat" : "Seats"}
                  </option>
                ))}
              </select>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => dispatch(handleCloseDialog())}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 font-semibold text-black"
                >
                  Cancel
                </button>

                <button
                  onClick={handleGoOnline}
                  className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-white"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}

        <Divider sx={{ my: 2.5, borderColor: "rgba(255,255,255,0.2)" }} />

        <Grid container spacing={2}>
          <Grid size={{ xs: 6, sm: 4 }}>
            <Typography sx={{ fontSize: 11, color: "#A7F3D0" }}>
              Vehicle
            </Typography>
            <Typography sx={{ fontSize: 14, fontWeight: 600, mt: 0.5 }}>
              Honda Activa
            </Typography>
          </Grid>

          <Grid size={{ xs: 6, sm: 4 }}>
            <Typography sx={{ fontSize: 11, color: "#A7F3D0" }}>
              Vehicle Number
            </Typography>
            <Typography sx={{ fontSize: 14, fontWeight: 600, mt: 0.5 }}>
              WB 02 AB 1234
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography sx={{ fontSize: 11, color: "#A7F3D0" }}>
              Driver Rating
            </Typography>
            <Stack
              direction="row"
              sx={{ alignItems: "center", mt: 0.5 }}
              spacing={0.5}
            >
              <Star size={16} fill="#FACC15" color="#FACC15" />
              <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
                4.8 / 5
              </Typography>
            </Stack>
          </Grid>
        </Grid>
      </Paper>

      {/* Statistics */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Earnings"
            value={`₹${totalEarnings.toLocaleString("en-IN")}`}
            // subtitle="From completed sample rides"
            icon={<Wallet size={21} />}
            color="#059669"
            bg="#ECFDF5"
            // trend="+12.5% this month"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Completed Rides"
            value="128"
            // subtitle="All-time completed rides"
            icon={<CarFront size={21} />}
            color="#2563EB"
            bg="#EFF6FF"
            // trend="+8 rides this week"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Upcoming Rides"
            value={upcomingRides.length.toString()}
            // subtitle="Scheduled ride bookings"
            icon={<CalendarDays size={21} />}
            color="#D97706"
            bg="#FEF3C7"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Average Rating"
            value="4.8"
            // subtitle="Based on rider reviews"
            icon={<Star size={21} />}
            color="#7C3AED"
            bg="#F3E8FF"
            // trend="Excellent performance"
          />
        </Grid>
      </Grid>

      {/* Main Content */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {/* Earnings Summary */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              height: "100%",
              border: "1px solid #E5E7EB",
              borderRadius: 3,
            }}
          >
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", alignItems: "center" }}
            >
              <Box>
                <Typography
                  sx={{ fontSize: 16, fontWeight: 700, color: "#111827" }}
                >
                  Earnings Summary
                </Typography>

                <Typography sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5 }}>
                  Your income overview
                </Typography>
              </Box>

              <Chip
                label="This Month"
                size="small"
                sx={{ bgcolor: "#ECFDF5", color: "#059669", fontWeight: 600 }}
              />
            </Stack>

            <Box sx={{ mt: 3 }}>
              <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                Total earnings
              </Typography>

              <Typography
                sx={{
                  fontSize: 32,
                  fontWeight: 700,
                  color: "#111827",
                  mt: 0.5,
                }}
              >
                ₹18,450
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", mt: 1 }}
              >
                <ArrowUpRight size={16} color="#059669" />
                <Typography
                  sx={{ fontSize: 12, color: "#059669", fontWeight: 600 }}
                >
                  12.5% increase
                </Typography>
                <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
                  compared to last month
                </Typography>
              </Stack>
            </Box>

            {/* Weekly Earnings Bars */}
            <Box sx={{ mt: 4 }}>
              <Stack
                direction="row"
                sx={{
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  height: 135,
                  gap: 1,
                }}
              >
                {[
                  { day: "Mon", value: 45 },
                  { day: "Tue", value: 75 },
                  { day: "Wed", value: 55 },
                  { day: "Thu", value: 90 },
                  { day: "Fri", value: 65 },
                  { day: "Sat", value: 100 },
                  { day: "Sun", value: 80 },
                ].map((item) => (
                  <Box
                    key={item.day}
                    sx={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1,
                      height: "100%",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Box
                      sx={{
                        width: "100%",
                        maxWidth: 45,
                        height: `${item.value}%`,
                        borderRadius: "6px 6px 0 0",
                        backgroundColor:
                          item.day === "Sat" ? "#047857" : "#A7F3D0",
                      }}
                    />

                    <Typography sx={{ fontSize: 10, color: "#94A3B8" }}>
                      {item.day}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          </Paper>
        </Grid>

        {/* Quick Actions */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              height: "100%",
              border: "1px solid #E5E7EB",
              borderRadius: 3,
            }}
          >
            <Typography
              sx={{ fontSize: 16, fontWeight: 700, color: "#111827" }}
            >
              Quick Actions
            </Typography>

            <Typography
              sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5, mb: 2.5 }}
            >
              Manage your driving activity
            </Typography>

            <Stack spacing={1.5}>
              {[
                {
                  title: "Find Ride Requests",
                  subtitle: "Discover riders travelling your way",
                  icon: <Navigation size={20} />,
                  color: "#059669",
                  bg: "#ECFDF5",
                },
                {
                  title: "My Rides",
                  subtitle: "View and manage your bookings",
                  icon: <CarFront size={20} />,
                  color: "#2563EB",
                  bg: "#EFF6FF",
                },
                {
                  title: "Earnings & Payments",
                  subtitle: "Track your income and payouts",
                  icon: <Wallet size={20} />,
                  color: "#7C3AED",
                  bg: "#F3E8FF",
                },
                {
                  title: "My Profile",
                  subtitle: "Manage your vehicle and documents",
                  icon: <Users size={20} />,
                  color: "#D97706",
                  bg: "#FEF3C7",
                },
              ].map((action) => (
                <Button
                  key={action.title}
                  fullWidth
                  sx={{
                    p: 1.5,
                    justifyContent: "space-between",
                    textAlign: "left",
                    color: "#111827",
                    borderRadius: 2,
                    border: "1px solid #F1F5F9",
                    textTransform: "none",
                    "&:hover": { backgroundColor: "#F8FAFC" },
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center" }}
                  >
                    <Box
                      sx={{
                        p: 1.2,
                        borderRadius: 2,
                        bgcolor: action.bg,
                        color: action.color,
                        display: "flex",
                      }}
                    >
                      {action.icon}
                    </Box>

                    <Box>
                      <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                        {action.title}
                      </Typography>

                      <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
                        {action.subtitle}
                      </Typography>
                    </Box>
                  </Stack>

                  <ArrowRight size={17} color="#94A3B8" />
                </Button>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {/* Upcoming Rides */}
      <Paper
        elevation={0}
        sx={{
          mb: 3,
          border: "1px solid #E5E7EB",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Box sx={{ p: 2.5 }}>
          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", alignItems: "center" }}
          >
            <Box>
              <Typography
                sx={{ fontSize: 16, fontWeight: 700, color: "#111827" }}
              >
                Upcoming Rides
              </Typography>

              <Typography sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5 }}>
                Your next scheduled bookings
              </Typography>
            </Box>

            <Button
              endIcon={<ArrowRight size={15} />}
              sx={{ color: "#059669", textTransform: "none", fontSize: 12 }}
            >
              View All
            </Button>
          </Stack>
        </Box>

        <Divider />

        <TableContainer sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 750 }}>
            <TableHead>
              <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                {["Rider", "Route", "Date & Time", "Fare", "Status"].map(
                  (item) => (
                    <TableCell
                      key={item}
                      sx={{ fontSize: 12, fontWeight: 700, color: "#64748B" }}
                    >
                      {item}
                    </TableCell>
                  ),
                )}
              </TableRow>
            </TableHead>

            <TableBody>
              {upcomingRides.map((ride) => (
                <TableRow key={ride.id} hover>
                  <TableCell>
                    <Stack
                      direction="row"
                      sx={{ alignItems: "center" }}
                      spacing={1}
                    >
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: "#D1FAE5",
                          color: "#047857",
                          fontSize: 12,
                        }}
                      >
                        {ride.rider.charAt(0)}
                      </Avatar>

                      <Box>
                        <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                          {ride.rider}
                        </Typography>
                        <Typography sx={{ fontSize: 10, color: "#94A3B8" }}>
                          {ride.id}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Stack spacing={0.5}>
                      <Stack
                        direction="row"
                        sx={{ alignItems: "center" }}
                        spacing={0.7}
                      >
                        <MapPin size={13} color="#059669" />
                        <Typography sx={{ fontSize: 12 }}>
                          {ride.pickup}
                        </Typography>
                      </Stack>

                      <Stack
                        direction="row"
                        sx={{ alignItems: "center" }}
                        spacing={0.7}
                      >
                        <MapPin size={13} color="#DC2626" />
                        <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                          {ride.destination}
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Typography sx={{ fontSize: 12 }}>{ride.date}</Typography>
                    <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
                      {ride.time}
                    </Typography>
                  </TableCell>

                  <TableCell sx={{ fontSize: 13, fontWeight: 700 }}>
                    ₹{ride.fare}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={ride.status}
                      size="small"
                      sx={{
                        bgcolor: "#EFF6FF",
                        color: "#2563EB",
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Performance */}
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              border: "1px solid #E5E7EB",
              borderRadius: 3,
            }}
          >
            <Typography sx={{ fontSize: 16, fontWeight: 700 }}>
              Your Performance
            </Typography>

            <Stack spacing={2.5} sx={{ mt: 3 }}>
              {[
                { label: "Ride Completion", value: 95 },
                { label: "Acceptance Rate", value: 88 },
                { label: "On-time Arrival", value: 92 },
              ].map((item) => (
                <Box key={item.label}>
                  <Stack
                    direction="row"
                    sx={{ justifyContent: "space-between", mb: 1 }}
                  >
                    <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                      {item.label}
                    </Typography>

                    <Typography sx={{ fontSize: 12, fontWeight: 700 }}>
                      {item.value}%
                    </Typography>
                  </Stack>

                  <Box sx={{ height: 8, bgcolor: "#E2E8F0", borderRadius: 5 }}>
                    <Box
                      sx={{
                        height: "100%",
                        width: `${item.value}%`,
                        bgcolor: "#059669",
                        borderRadius: 5,
                      }}
                    />
                  </Box>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              border: "1px solid #E5E7EB",
              borderRadius: 3,
              height: "100%",
            }}
          >
            <Typography sx={{ fontSize: 16, fontWeight: 700 }}>
              Weekly Summary
            </Typography>

            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={6}>
                <Box sx={{ p: 2, bgcolor: "#ECFDF5", borderRadius: 2 }}>
                  <ArrowUpRight size={19} color="#059669" />
                  <Typography sx={{ fontSize: 22, fontWeight: 700, mt: 1 }}>
                    ₹4,850
                  </Typography>
                  <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                    Weekly Earnings
                  </Typography>
                </Box>
              </Grid>

              <Grid size={6}>
                <Box sx={{ p: 2, bgcolor: "#EFF6FF", borderRadius: 2 }}>
                  <CarFront size={19} color="#2563EB" />
                  <Typography sx={{ fontSize: 22, fontWeight: 700, mt: 1 }}>
                    24
                  </Typography>
                  <Typography sx={{ fontSize: 11, color: "#64748B" }}>
                    Total Rides
                  </Typography>
                </Box>
              </Grid>
            </Grid>

            <Divider sx={{ my: 2 }} />

            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", alignItems: "center" }}
            >
              <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                Average earnings per ride
              </Typography>

              <Typography
                sx={{ fontSize: 14, fontWeight: 700, color: "#059669" }}
              >
                ₹202
              </Typography>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
