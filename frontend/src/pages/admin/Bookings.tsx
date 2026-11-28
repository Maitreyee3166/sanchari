
import { useMemo, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Grid,
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
} from "@mui/material";

import {
  Search,
  CalendarDays,
  ClipboardList,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  X,
  MapPin,
  User,
  CarFront,
} from "lucide-react";

import type { SelectChangeEvent } from "@mui/material";

type BookingStatus = "Confirmed" | "Pending" | "Completed" | "Cancelled";
type PaymentStatus = "Paid" | "Pending" | "Refunded";

interface Booking {
  id: string;
  rider: string;
  riderEmail: string;
  driver: string;
  driverPhone: string;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  fare: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
  passengers: number;
}

const initialBookings: Booking[] = [
  {
    id: "BK-1001",
    rider: "Priya Das",
    riderEmail: "priya@gmail.com",
    driver: "Rahul Sharma",
    driverPhone: "9876543210",
    pickup: "Salt Lake",
    destination: "Park Street",
    date: "2026-11-18",
    time: "09:30 AM",
    fare: 250,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    bookingStatus: "Completed",
    passengers: 1,
  },
  {
    id: "BK-1002",
    rider: "Amit Roy",
    riderEmail: "amit@gmail.com",
    driver: "Sourav Das",
    driverPhone: "9876543211",
    pickup: "Howrah",
    destination: "Esplanade",
    date: "2026-11-19",
    time: "10:00 AM",
    fare: 180,
    paymentMethod: "Cash",
    paymentStatus: "Pending",
    bookingStatus: "Confirmed",
    passengers: 2,
  },
  {
    id: "BK-1003",
    rider: "Sneha Paul",
    riderEmail: "sneha@gmail.com",
    driver: "Arjun Singh",
    driverPhone: "9876543212",
    pickup: "Dum Dum",
    destination: "Sealdah",
    date: "2026-11-19",
    time: "11:30 AM",
    fare: 150,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    bookingStatus: "Confirmed",
    passengers: 1,
  },
  {
    id: "BK-1004",
    rider: "Arjun Das",
    riderEmail: "arjun@gmail.com",
    driver: "Vikash Kumar",
    driverPhone: "9876543213",
    pickup: "New Town",
    destination: "Howrah",
    date: "2026-11-17",
    time: "02:00 PM",
    fare: 320,
    paymentMethod: "Card",
    paymentStatus: "Refunded",
    bookingStatus: "Cancelled",
    passengers: 1,
  },
  {
    id: "BK-1005",
    rider: "Ananya Sen",
    riderEmail: "ananya@gmail.com",
    driver: "Rahul Sharma",
    driverPhone: "9876543210",
    pickup: "Garia",
    destination: "Jadavpur",
    date: "2026-11-20",
    time: "08:00 AM",
    fare: 120,
    paymentMethod: "UPI",
    paymentStatus: "Pending",
    bookingStatus: "Pending",
    passengers: 1,
  },
  {
    id: "BK-1006",
    rider: "Moumita Roy",
    riderEmail: "moumita@gmail.com",
    driver: "Sourav Das",
    driverPhone: "9876543211",
    pickup: "Behala",
    destination: "Esplanade",
    date: "2026-11-20",
    time: "05:30 PM",
    fare: 200,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    bookingStatus: "Confirmed",
    passengers: 2,
  },
];

const statusStyles: Record<BookingStatus, { color: string; bg: string }> = {
  Confirmed: { color: "#2563EB", bg: "#EFF6FF" },
  Pending: { color: "#D97706", bg: "#FEF3C7" },
  Completed: { color: "#059669", bg: "#ECFDF5" },
  Cancelled: { color: "#DC2626", bg: "#FEE2E2" },
};

const paymentStyles: Record<PaymentStatus, { color: string; bg: string }> = {
  Paid: { color: "#059669", bg: "#ECFDF5" },
  Pending: { color: "#D97706", bg: "#FEF3C7" },
  Refunded: { color: "#7C3AED", bg: "#F3E8FF" },
};

const StatCard = ({
  title,
  value,
  icon,
  color,
  bg,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  bg: string;
}) => (
  <Paper
    elevation={0}
    sx={{
      p: 2.5,
      border: "1px solid #E5E7EB",
      borderRadius: 3,
    }}
  >
    <Stack direction="row" sx={{justifyContent: "space-between" , alignItems: "center"}}>
      <Typography sx={{ color: "#64748B", fontSize: 13 }}>
        {title}
      </Typography>

      <Box
        sx={{
          p: 1.2,
          borderRadius: 2,
          color,
          backgroundColor: bg,
          display: "flex",
        }}
      >
        {icon}
      </Box>
    </Stack>

    <Typography sx={{ mt: 2, fontSize: 26, fontWeight: 700, color: "#111827" }}>
      {value.toLocaleString()}
    </Typography>
  </Paper>
);

const Bookings = () => {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const searchValue = search.toLowerCase();

      const matchesSearch = [
        booking.id,
        booking.rider,
        booking.driver,
        booking.pickup,
        booking.destination,
      ].some((value) => value.toLowerCase().includes(searchValue));

      const matchesStatus =
        statusFilter === "All" || booking.bookingStatus === statusFilter;

      const matchesPayment =
        paymentFilter === "All" || booking.paymentStatus === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [bookings, search, statusFilter, paymentFilter]);

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter((b) => b.bookingStatus === "Confirmed").length,
    completed: bookings.filter((b) => b.bookingStatus === "Completed").length,
    pending: bookings.filter((b) => b.bookingStatus === "Pending").length,
    cancelled: bookings.filter((b) => b.bookingStatus === "Cancelled").length,
  };

  const handleStatusChange = (
    event: SelectChangeEvent,
  ) => {
    setStatusFilter(event.target.value);
    setPage(0);
  };

  const handlePaymentChange = (event: SelectChangeEvent) => {
    setPaymentFilter(event.target.value);
    setPage(0);
  };

  const handleCancelBooking = (id: string) => {
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === id
          ? {
              ...booking,
              bookingStatus: "Cancelled",
              paymentStatus:
                booking.paymentStatus === "Paid" ? "Refunded" : booking.paymentStatus,
            }
          : booking,
      ),
    );

    setSelectedBooking(null);
  };

  const paginatedBookings = filteredBookings.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  return (
    <Box sx={{ p: { md: 3 }, backgroundColor: "#F8FAFC", minHeight: "100vh" , mt: "45px" }}>
      {/* Header */}
      {/* <Box sx={{ mb: 3 }}>
        <Typography sx={{ fontSize: 25, fontWeight: 700, color: "#111827" }}>
          Bookings Management
        </Typography>

        <Typography sx={{ color: "#64748B", fontSize: 13, mt: 0.5 }}>
          Manage and monitor all ride bookings on Sanchari.
        </Typography>
      </Box> */}

      {/* Statistics */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Bookings"
            value={stats.total}
            icon={<ClipboardList size={21} />}
            color="#2563EB"
            bg="#EFF6FF"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Confirmed Bookings"
            value={stats.confirmed}
            icon={<CheckCircle size={21} />}
            color="#059669"
            bg="#ECFDF5"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Pending Bookings"
            value={stats.pending}
            icon={<Clock size={21} />}
            color="#D97706"
            bg="#FEF3C7"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Cancelled Bookings"
            value={stats.cancelled}
            icon={<XCircle size={21} />}
            color="#DC2626"
            bg="#FEE2E2"
          />
        </Grid>
      </Grid>

      {/* Filters */}
      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 2.5,
          border: "1px solid #E5E7EB",
          borderRadius: 3,
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
        //   alignItems={{ xs: "stretch", md: "center" }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Search booking, rider, driver or route..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={18} color="#94A3B8" />
                  </InputAdornment>
                ),
              },
            }}
          />

          <FormControl size="small" sx={{ minWidth: 160 }}>
            <Select value={statusFilter} onChange={handleStatusChange}>
              <MenuItem value="All">All Booking Status</MenuItem>
              <MenuItem value="Confirmed">Confirmed</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
              <MenuItem value="Cancelled">Cancelled</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 150 }}>
            <Select value={paymentFilter} onChange={handlePaymentChange}>
              <MenuItem value="All">All Payments</MenuItem>
              <MenuItem value="Paid">Paid</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Refunded">Refunded</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Paper>

      {/* Bookings Table */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #E5E7EB",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Box sx={{ p: 2.5 }}>
          <Typography sx={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>
            All Bookings
          </Typography>

          <Typography sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5 }}>
            {filteredBookings.length} booking(s) found
          </Typography>
        </Box>

        <TableContainer sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 1050 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#F8FAFC" }}>
                {[
                  "Booking ID",
                  "Rider",
                  "Driver",
                  "Route",
                  "Date & Time",
                  "Fare",
                  "Payment",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <TableCell
                    key={heading}
                    sx={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#64748B",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {heading}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {paginatedBookings.length > 0 ? (
                paginatedBookings.map((booking) => (
                  <TableRow key={booking.id} hover>
                    <TableCell sx={{ fontSize: 13, fontWeight: 700, color: "#059669" }}>
                      {booking.id}
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                        {booking.rider}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
                        {booking.riderEmail}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ fontSize: 13 }}>
                      {booking.driver}
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontSize: 12, color: "#334155" }}>
                        {booking.pickup}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
                        to {booking.destination}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontSize: 12 }}>
                        {booking.date}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
                        {booking.time}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ fontSize: 13, fontWeight: 600 }}>
                      ₹{booking.fare}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={booking.paymentStatus}
                        size="small"
                        sx={{
                          color: paymentStyles[booking.paymentStatus].color,
                          backgroundColor: paymentStyles[booking.paymentStatus].bg,
                          fontSize: 11,
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={booking.bookingStatus}
                        size="small"
                        sx={{
                          color: statusStyles[booking.bookingStatus].color,
                          backgroundColor: statusStyles[booking.bookingStatus].bg,
                          fontSize: 11,
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={0.5}>
                        <IconButton
                          size="small"
                          onClick={() => setSelectedBooking(booking)}
                          sx={{ color: "#2563EB" }}
                        >
                          <Eye size={17} />
                        </IconButton>

                        {booking.bookingStatus !== "Cancelled" &&
                          booking.bookingStatus !== "Completed" && (
                            <IconButton
                              size="small"
                              onClick={() => handleCancelBooking(booking.id)}
                              sx={{ color: "#DC2626" }}
                              title="Cancel booking"
                            >
                              <X size={17} />
                            </IconButton>
                          )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={9} align="center" sx={{ py: 5 }}>
                    <Typography sx={{ color: "#94A3B8", fontSize: 13 }}>
                      No bookings found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filteredBookings.length}
          page={page}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[5, 10, 25]}
          onPageChange={(_, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(Number(e.target.value));
            setPage(0);
          }}
        />
      </Paper>

      {/* Booking Details Dialog */}
      <Dialog
        open={Boolean(selectedBooking)}
        onClose={() => setSelectedBooking(null)}
        fullWidth
        maxWidth="sm"
      >
        {selectedBooking && (
          <>
            <DialogTitle>
              <Stack direction="row" sx={{justifyContent: "space-between" , alignItems: "center"}}>
                <Box>
                  <Typography sx={{ fontSize: 18, fontWeight: 700 }}>
                    Booking Details
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: "#94A3B8" }}>
                    {selectedBooking.id}
                  </Typography>
                </Box>

                <IconButton onClick={() => setSelectedBooking(null)}>
                  <X size={19} />
                </IconButton>
              </Stack>
            </DialogTitle>

            <Divider />

            <DialogContent>
              <Stack spacing={2.5}>
                <Box>
                  <Typography sx={{ fontSize: 12, color: "#94A3B8", mb: 1 }}>
                    RIDER INFORMATION
                  </Typography>

                  <Stack direction="row" sx={{alignItems: "center"}} spacing={1.5}>
                    <User size={20} color="#059669" />
                    <Box>
                      <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
                        {selectedBooking.rider}
                      </Typography>
                      <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                        {selectedBooking.riderEmail}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>

                <Divider />

                <Box>
                  <Typography sx={{ fontSize: 12, color: "#94A3B8", mb: 1 }}>
                    DRIVER INFORMATION
                  </Typography>

                  <Stack direction="row" sx={{alignItems: "center"}} spacing={1.5}>
                    <CarFront size={20} color="#059669" />
                    <Box>
                      <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
                        {selectedBooking.driver}
                      </Typography>
                      <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                        {selectedBooking.driverPhone}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>

                <Divider />

                <Box>
                  <Typography sx={{ fontSize: 12, color: "#94A3B8", mb: 1 }}>
                    JOURNEY DETAILS
                  </Typography>

                  <Stack spacing={1.5}>
                    <Stack direction="row" spacing={1.5} sx={{alignItems: "center"}}>
                      <MapPin size={18} color="#059669" />
                      <Box>
                        <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
                          Pickup
                        </Typography>
                        <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                          {selectedBooking.pickup}
                        </Typography>
                      </Box>
                    </Stack>

                    <Stack direction="row" spacing={1.5} sx={{alignItems: "center"}}>
                      <MapPin size={18} color="#DC2626" />
                      <Box>
                        <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
                          Destination
                        </Typography>
                        <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                          {selectedBooking.destination}
                        </Typography>
                      </Box>
                    </Stack>

                    <Stack direction="row" spacing={1.5} sx={{alignItems: "center"}}>
                      <CalendarDays size={18} color="#64748B" />
                      <Typography sx={{ fontSize: 13 }}>
                        {selectedBooking.date} · {selectedBooking.time}
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>

                <Divider />

                <Box>
                  <Typography sx={{ fontSize: 12, color: "#94A3B8", mb: 1 }}>
                    PAYMENT DETAILS
                  </Typography>

                  <Stack spacing={1}>
                    <Stack direction="row" sx={{justifyContent: "space-between"}}>
                      <Typography sx={{ fontSize: 13, color: "#64748B" }}>
                        Total Fare
                      </Typography>
                      <Typography sx={{ fontSize: 14, fontWeight: 700 }}>
                        ₹{selectedBooking.fare}
                      </Typography>
                    </Stack>

                    <Stack direction="row" sx={{justifyContent: "space-between"}}>
                      <Typography sx={{ fontSize: 13, color: "#64748B" }}>
                        Payment Method
                      </Typography>
                      <Typography sx={{ fontSize: 13 }}>
                        {selectedBooking.paymentMethod}
                      </Typography>
                    </Stack>

                    <Stack direction="row" 
                    sx={{justifyContent: "space-between"}}
                    >
                      <Typography sx={{ fontSize: 13, color: "#64748B" }}>
                        Payment Status
                      </Typography>
                      <Chip
                        size="small"
                        label={selectedBooking.paymentStatus}
                        sx={{
                          color: paymentStyles[selectedBooking.paymentStatus].color,
                          backgroundColor: paymentStyles[selectedBooking.paymentStatus].bg,
                        }}
                      />
                    </Stack>

                    <Stack direction="row" 
                   sx={{justifyContent: "space-between"}}
                    >
                      <Typography sx={{ fontSize: 13, color: "#64748B" }}>
                        Passengers
                      </Typography>
                      <Typography sx={{ fontSize: 13 }}>
                        {selectedBooking.passengers}
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>

                <Divider />

                <Stack direction="row" 
                sx={{justifyContent: "space-between", alignItems: "center"}}
                >

                  <Typography sx={{ fontSize: 13, color: "#64748B" }}>
                    Booking Status
                  </Typography>

                  <Chip
                    size="small"
                    label={selectedBooking.bookingStatus}
                    sx={{
                      color: statusStyles[selectedBooking.bookingStatus].color,
                      backgroundColor: statusStyles[selectedBooking.bookingStatus].bg,
                    }}
                  />
                </Stack>
              </Stack>
            </DialogContent>

            <DialogActions sx={{ p: 2.5 }}>
              {selectedBooking.bookingStatus !== "Cancelled" &&
                selectedBooking.bookingStatus !== "Completed" && (
                  <Button
                    color="error"
                    variant="outlined"
                    onClick={() => handleCancelBooking(selectedBooking.id)}
                  >
                    Cancel Booking
                  </Button>
                )}

              <Button
                variant="contained"
                onClick={() => setSelectedBooking(null)}
                sx={{
                  backgroundColor: "#059669",
                  "&:hover": { backgroundColor: "#047857" },
                }}
              >
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Bookings;
