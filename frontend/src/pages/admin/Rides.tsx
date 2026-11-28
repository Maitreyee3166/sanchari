
import { useMemo, useState } from "react";

import {
  Avatar,
  Box,
  Chip,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  Search,
  CarFront,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Ban,
  Trash2,
  MapPin,
  IndianRupee,
} from "lucide-react";

interface Ride {
  id: number;
  rider: string;
  driver: string;
  pickup: string;
  destination: string;
  date: string;
  fare: number;
  status: "Completed" | "Ongoing" | "Cancelled" | "Pending";
}

const initialRides: Ride[] = [
  {
    id: 1001,
    rider: "Rahul Sharma",
    driver: "Amit Roy",
    pickup: "Salt Lake, Kolkata",
    destination: "Park Street, Kolkata",
    date: "18 Nov 2026",
    fare: 150,
    status: "Completed",
  },
  {
    id: 1002,
    rider: "Priya Das",
    driver: "Sourav Das",
    pickup: "Howrah Station",
    destination: "Esplanade, Kolkata",
    date: "18 Nov 2026",
    fare: 120,
    status: "Ongoing",
  },
  {
    id: 1003,
    rider: "Ananya Sen",
    driver: "Rahul Sharma",
    pickup: "New Town, Kolkata",
    destination: "Sector V, Kolkata",
    date: "17 Nov 2026",
    fare: 100,
    status: "Completed",
  },
  {
    id: 1004,
    rider: "Arjun Singh",
    driver: "Vikash Kumar",
    pickup: "Dum Dum, Kolkata",
    destination: "Sealdah, Kolkata",
    date: "17 Nov 2026",
    fare: 180,
    status: "Cancelled",
  },
  {
    id: 1005,
    rider: "Sneha Paul",
    driver: "Amit Roy",
    pickup: "Garia, Kolkata",
    destination: "Jadavpur, Kolkata",
    date: "16 Nov 2026",
    fare: 90,
    status: "Pending",
  },
  {
    id: 1006,
    rider: "Moumita Roy",
    driver: "Sourav Das",
    pickup: "Behala, Kolkata",
    destination: "Alipore, Kolkata",
    date: "16 Nov 2026",
    fare: 130,
    status: "Completed",
  },
  {
    id: 1007,
    rider: "Rohan Dey",
    driver: "Vikash Kumar",
    pickup: "Barasat, Kolkata",
    destination: "Airport, Kolkata",
    date: "15 Nov 2026",
    fare: 200,
    status: "Cancelled",
  },
];

const Rides = () => {
  const [rides, setRides] = useState<Ride[]>(initialRides);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const completedRides = rides.filter(
    (ride) => ride.status === "Completed"
  ).length;

  const ongoingRides = rides.filter(
    (ride) => ride.status === "Ongoing"
  ).length;

  const cancelledRides = rides.filter(
    (ride) => ride.status === "Cancelled"
  ).length;

  const totalRevenue = rides
    .filter((ride) => ride.status === "Completed")
    .reduce((total, ride) => total + ride.fare, 0);

  const filteredRides = useMemo(() => {
    return rides.filter((ride) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        ride.rider.toLowerCase().includes(searchText) ||
        ride.driver.toLowerCase().includes(searchText) ||
        ride.pickup.toLowerCase().includes(searchText) ||
        ride.destination.toLowerCase().includes(searchText) ||
        String(ride.id).includes(searchText);

      const matchesStatus =
        statusFilter === "All" || ride.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [rides, search, statusFilter]);

  const handleCancel = (id: number) => {
    setRides((prev) =>
      prev.map((ride) =>
        ride.id === id && ride.status !== "Completed"
          ? { ...ride, status: "Cancelled" }
          : ride
      )
    );
  };

  const handleDelete = (id: number) => {
    setRides((prev) => prev.filter((ride) => ride.id !== id));
  };

  const getStatusColor = (status: Ride["status"]) => {
    switch (status) {
      case "Completed":
        return "success";
      case "Ongoing":
        return "info";
      case "Cancelled":
        return "error";
      case "Pending":
        return "warning";
      default:
        return "default";
    }
  };

  const stats = [
    {
      title: "Total Rides",
      value: rides.length,
      icon: <CarFront size={22} />,
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      title: "Completed Rides",
      value: completedRides,
      icon: <CheckCircle size={22} />,
      color: "#059669",
      bg: "#ecfdf5",
    },
    {
      title: "Ongoing Rides",
      value: ongoingRides,
      icon: <Clock size={22} />,
      color: "#0284c7",
      bg: "#f0f9ff",
    },
    {
      title: "Cancelled Rides",
      value: cancelledRides,
      icon: <XCircle size={22} />,
      color: "#dc2626",
      bg: "#fef2f2",
    },
  ];

  return (
    <Box
      sx={{
        p: { md: 3 },
        bgcolor: "#f8fafc",
        minHeight: "100vh",
        mt: "45px",
      }}
    >
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        // justifyContent="space-between"
        // alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        {/* <Box>
          <Typography variant="h4"  color="#0f172a">
            Rides Management
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Monitor and manage all rides on Sanchari.
          </Typography>
        </Box> */}

      </Stack>

      {/* Statistics */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2.5,
          mb: 3,
        }}
      >
        {stats.map((stat) => (
          <Paper
            key={stat.title}
            elevation={0}
            sx={{
              p: 2.5,
              border: "1px solid #e2e8f0",
              borderRadius: 3,
            }}
          >
            <Stack direction="row" >
              <Box>
                <Typography color="text.secondary" sx={{ fontSize: 14 }}>
                  {stat.title}
                </Typography>
                <Typography variant="h4" sx={{ mt: 1 }}>
                  {stat.value}
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: stat.bg,
                  color: stat.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {stat.icon}
              </Box>
            </Stack>
          </Paper>
        ))}
      </Box>

      {/* Revenue Card */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          mb: 3,
          border: "1px solid #e2e8f0",
          borderRadius: 3,
        }}
      >
        <Stack direction="row" spacing={2}>
          <Box
            sx={{
              width: 48,
              height: 48,
              bgcolor: "#ecfdf5",
              color: "#059669",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IndianRupee size={22} />
          </Box>

          <Box>
            <Typography color="text.secondary" sx={{ fontSize: 14 }}>
              Completed Rides Revenue
            </Typography>
            <Typography variant="h5" >
              ₹{totalRevenue.toLocaleString("en-IN")}
            </Typography>
          </Box>
        </Stack>
      </Paper>

      {/* Rides Table */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #e2e8f0",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        {/* Table Header */}
        <Box
          sx={{
            p: 2.5,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h6" >
              All Rides
            </Typography>
            <Typography color="text.secondary" sx={{ fontSize: 13 }}>
              View ride details and manage ride activity.
            </Typography>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <TextField
              size="small"
              placeholder="Search rides..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              sx={{ minWidth: { sm: 220 } }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Select
              size="small"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(0);
              }}
              sx={{ minWidth: 140 }}
            >
              <MenuItem value="All">All Status</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
              <MenuItem value="Ongoing">Ongoing</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Cancelled">Cancelled</MenuItem>
            </Select>
          </Stack>
        </Box>

        {/* Table */}
        <TableContainer>
          <Table sx={{ minWidth: 1100 }}>
            <TableHead sx={{ bgcolor: "#f8fafc" }}>
              <TableRow>
                {[
                  "Ride ID",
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
              {filteredRides
                .slice(
                  page * rowsPerPage,
                  page * rowsPerPage + rowsPerPage
                )
                .map((ride) => (
                  <TableRow key={ride.id} hover>
                    <TableCell>
                      <Typography
                        
                        sx={{ fontSize: 13, color: "#059669" }}
                      >
                        #{ride.id}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <Avatar
                          sx={{
                            width: 34,
                            height: 34,
                            bgcolor: "#d1fae5",
                            color: "#047857",
                            fontSize: 13,
                          }}
                        >
                          {ride.rider.charAt(0)}
                        </Avatar>
                        <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                          {ride.rider}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontSize: 13 }}>
                        {ride.driver}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ minWidth: 220 }}>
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
                        {ride.date}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontSize: 13 }}>
                        ₹{ride.fare}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={ride.status}
                        size="small"
                        color={getStatusColor(ride.status)}
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={0.5}>
                        <Tooltip title="View Ride">
                          <IconButton size="small" color="primary">
                            <Eye size={17} />
                          </IconButton>
                        </Tooltip>

                        {ride.status !== "Completed" &&
                          ride.status !== "Cancelled" && (
                            <Tooltip title="Cancel Ride">
                              <IconButton
                                size="small"
                                color="warning"
                                onClick={() => handleCancel(ride.id)}
                              >
                                <Ban size={17} />
                              </IconButton>
                            </Tooltip>
                          )}

                        <Tooltip title="Delete Ride">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDelete(ride.id)}
                          >
                            <Trash2 size={17} />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}

              {filteredRides.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
                    <Typography color="text.secondary">
                      No rides found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <TablePagination
          component="div"
          count={filteredRides.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25]}
        />
      </Paper>
    </Box>
  );
};

export default Rides;
