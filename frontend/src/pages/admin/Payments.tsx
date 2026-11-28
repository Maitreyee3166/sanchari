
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

import type { SelectChangeEvent } from "@mui/material";

import {
  Search,
  IndianRupee,
  CheckCircle,
  Clock,
  RefreshCcw,
  CreditCard,
  Eye,
  X,
  Wallet,
  Banknote,
  
} from "lucide-react";

type PaymentStatus = "Successful" | "Pending" | "Failed" | "Refunded";
type PaymentMethod = "UPI" | "Card" | "Net Banking" | "Wallet" | "Cash";

interface Payment {
  id: string;
  bookingId: string;
  rider: string;
  email: string;
  driver: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  date: string;
  time: string;
  reference: string;
}

const initialPayments: Payment[] = [
  {
    id: "TXN-1001",
    bookingId: "BK-1001",
    rider: "Priya Das",
    email: "priya@gmail.com",
    driver: "Rahul Sharma",
    amount: 250,
    method: "UPI",
    status: "Successful",
    date: "2026-11-18",
    time: "09:45 AM",
    reference: "UPI8745123690",
  },
  {
    id: "TXN-1002",
    bookingId: "BK-1002",
    rider: "Amit Roy",
    email: "amit@gmail.com",
    driver: "Sourav Das",
    amount: 180,
    method: "Cash",
    status: "Pending",
    date: "2026-11-19",
    time: "10:15 AM",
    reference: "CASH8745123691",
  },
  {
    id: "TXN-1003",
    bookingId: "BK-1003",
    rider: "Sneha Paul",
    email: "sneha@gmail.com",
    driver: "Arjun Singh",
    amount: 150,
    method: "Card",
    status: "Successful",
    date: "2026-11-19",
    time: "11:45 AM",
    reference: "CARD8745123692",
  },
  {
    id: "TXN-1004",
    bookingId: "BK-1004",
    rider: "Arjun Das",
    email: "arjun@gmail.com",
    driver: "Vikash Kumar",
    amount: 320,
    method: "UPI",
    status: "Refunded",
    date: "2026-11-17",
    time: "02:30 PM",
    reference: "UPI8745123693",
  },
  {
    id: "TXN-1005",
    bookingId: "BK-1005",
    rider: "Ananya Sen",
    email: "ananya@gmail.com",
    driver: "Rahul Sharma",
    amount: 120,
    method: "Net Banking",
    status: "Failed",
    date: "2026-11-20",
    time: "08:15 AM",
    reference: "NB8745123694",
  },
  {
    id: "TXN-1006",
    bookingId: "BK-1006",
    rider: "Moumita Roy",
    email: "moumita@gmail.com",
    driver: "Sourav Das",
    amount: 200,
    method: "UPI",
    status: "Successful",
    date: "2026-11-20",
    time: "05:45 PM",
    reference: "UPI8745123695",
  },
  {
    id: "TXN-1007",
    bookingId: "BK-1007",
    rider: "Rahul Sen",
    email: "rahul@gmail.com",
    driver: "Arjun Singh",
    amount: 450,
    method: "Wallet",
    status: "Successful",
    date: "2026-11-20",
    time: "06:20 PM",
    reference: "WAL8745123696",
  },
];

const statusStyles: Record<PaymentStatus, { color: string; bg: string }> = {
  Successful: { color: "#059669", bg: "#ECFDF5" },
  Pending: { color: "#D97706", bg: "#FEF3C7" },
  Failed: { color: "#DC2626", bg: "#FEE2E2" },
  Refunded: { color: "#7C3AED", bg: "#F3E8FF" },
};

const StatCard = ({
  title,
  value,
  icon,
  color,
  bg,
  subtitle,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  subtitle: string;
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
    <Stack direction="row" sx={{justifyContent: "space-between", alignItems: "center"}}>
      <Typography sx={{ fontSize: 13, color: "#64748B" }}>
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

    <Typography sx={{ fontSize: 25, fontWeight: 700, color: "#111827", mt: 2 }}>
      {value}
    </Typography>

    <Typography sx={{ fontSize: 11, color: "#94A3B8", mt: 1 }}>
      {subtitle}
    </Typography>
  </Paper>
);

const Payments = () => {
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [refundPayment, setRefundPayment] = useState<Payment | null>(null);

  const stats = useMemo(() => {
    const successful = payments.filter((p) => p.status === "Successful");
    const pending = payments.filter((p) => p.status === "Pending");
    const refunded = payments.filter((p) => p.status === "Refunded");

    return {
      revenue: successful.reduce((sum, p) => sum + p.amount, 0),
      successful: successful.length,
      pending: pending.length,
      refunds: refunded.reduce((sum, p) => sum + p.amount, 0),
    };
  }, [payments]);

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const value = search.toLowerCase();

      const matchesSearch = [
        payment.id,
        payment.bookingId,
        payment.rider,
        payment.driver,
        payment.reference,
      ].some((item) => item.toLowerCase().includes(value));

      const matchesStatus =
        statusFilter === "All" || payment.status === statusFilter;

      const matchesMethod =
        methodFilter === "All" || payment.method === methodFilter;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [payments, search, statusFilter, methodFilter]);

  const paymentMethods = useMemo(() => {
    return ["UPI", "Card", "Net Banking", "Wallet", "Cash"].map((method) => ({
      name: method,
      count: payments.filter((p) => p.method === method).length,
    }));
  }, [payments]);

  const handleRefund = () => {
    if (!refundPayment) return;

    setPayments((previous) =>
      previous.map((payment) =>
        payment.id === refundPayment.id
          ? { ...payment, status: "Refunded" }
          : payment,
      ),
    );

    setRefundPayment(null);
    setSelectedPayment(null);
  };

  const handleStatusChange = (event: SelectChangeEvent) => {
    setStatusFilter(event.target.value);
    setPage(0);
  };

  const handleMethodChange = (event: SelectChangeEvent) => {
    setMethodFilter(event.target.value);
    setPage(0);
  };

  const paginatedPayments = filteredPayments.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  return (
    <Box sx={{ p: { md: 3 }, backgroundColor: "#F8FAFC", minHeight: "100vh", mt: "45px" }}>
      {/* Header */}
      {/* <Box sx={{ mb: 3 }}>
        <Typography sx={{ fontSize: 25, fontWeight: 700, color: "#111827" }}>
          Payments Management
        </Typography>

        <Typography sx={{ fontSize: 13, color: "#64748B", mt: 0.5 }}>
          Track transactions, revenue, payment methods and refunds.
        </Typography>
      </Box> */}

      {/* Stats */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Revenue"
            value={`₹${stats.revenue.toLocaleString("en-IN")}`}
            subtitle="From successful payments"
            icon={<IndianRupee size={21} />}
            color="#059669"
            bg="#ECFDF5"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Successful Payments"
            value={stats.successful.toString()}
            subtitle="Completed transactions"
            icon={<CheckCircle size={21} />}
            color="#059669"
            bg="#ECFDF5"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Pending Payments"
            value={stats.pending.toString()}
            subtitle="Awaiting payment confirmation"
            icon={<Clock size={21} />}
            color="#D97706"
            bg="#FEF3C7"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Refunds"
            value={`₹${stats.refunds.toLocaleString("en-IN")}`}
            subtitle="Refunded transaction amount"
            icon={<RefreshCcw size={21} />}
            color="#7C3AED"
            bg="#F3E8FF"
          />
        </Grid>
      </Grid>

      {/* Payment method summary */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          mb: 3,
          border: "1px solid #E5E7EB",
          borderRadius: 3,
        }}
      >
        <Typography sx={{ fontSize: 16, fontWeight: 700, color: "#111827", mb: 2 }}>
          Payment Methods
        </Typography>

        <Grid container spacing={2}>
          {paymentMethods.map((method) => {
            const icons: Record<string, React.ReactNode> = {
              UPI: <Wallet size={20} />,
              Card: <CreditCard size={20} />,
              "Net Banking": <Banknote size={20} />,
              Wallet: <Wallet size={20} />,
              Cash: <IndianRupee size={20} />,
            };

            return (
              <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={method.name}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: "#F8FAFC",
                    border: "1px solid #F1F5F9",
                  }}
                >
                  <Stack direction="row" spacing={1}  sx={{alignItems: "center"}}>
                    <Box sx={{ color: "#059669", display: "flex" }}>
                      {icons[method.name]}
                    </Box>
                    <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                      {method.name}
                    </Typography>
                  </Stack>

                  <Typography sx={{ fontSize: 22, fontWeight: 700, mt: 1 }}>
                    {method.count}
                  </Typography>

                  <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
                    Transactions
                  </Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Paper>

      {/* Search and Filters */}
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
          sx={{ alignItems: "center"}}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Search transaction, booking, rider..."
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

          <FormControl size="small" sx={{ minWidth: 155 }}>
            <Select value={statusFilter} onChange={handleStatusChange}>
              <MenuItem value="All">All Status</MenuItem>
              <MenuItem value="Successful">Successful</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Failed">Failed</MenuItem>
              <MenuItem value="Refunded">Refunded</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 155 }}>
            <Select value={methodFilter} onChange={handleMethodChange}>
              <MenuItem value="All">All Methods</MenuItem>
              <MenuItem value="UPI">UPI</MenuItem>
              <MenuItem value="Card">Card</MenuItem>
              <MenuItem value="Net Banking">Net Banking</MenuItem>
              <MenuItem value="Wallet">Wallet</MenuItem>
              <MenuItem value="Cash">Cash</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Paper>

      {/* Transaction Table */}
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
            Transaction History
          </Typography>

          <Typography sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5 }}>
            {filteredPayments.length} transaction(s) found
          </Typography>
        </Box>

        <TableContainer sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 1000 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#F8FAFC" }}>
                {[
                  "Transaction ID",
                  "Rider",
                  "Booking ID",
                  "Amount",
                  "Method",
                  "Date",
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
              {paginatedPayments.length > 0 ? (
                paginatedPayments.map((payment) => (
                  <TableRow key={payment.id} hover>
                    <TableCell sx={{ fontSize: 13, fontWeight: 700, color: "#059669" }}>
                      {payment.id}
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                        {payment.rider}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
                        {payment.email}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ fontSize: 13 }}>
                      {payment.bookingId}
                    </TableCell>

                    <TableCell sx={{ fontSize: 13, fontWeight: 700 }}>
                      ₹{payment.amount}
                    </TableCell>

                    <TableCell sx={{ fontSize: 13 }}>
                      {payment.method}
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontSize: 12 }}>
                        {payment.date}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
                        {payment.time}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={payment.status}
                        size="small"
                        sx={{
                          color: statusStyles[payment.status].color,
                          backgroundColor: statusStyles[payment.status].bg,
                          fontWeight: 600,
                          fontSize: 11,
                        }}
                      />
                    </TableCell>

                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={() => setSelectedPayment(payment)}
                        sx={{ color: "#2563EB" }}
                        title="View transaction"
                      >
                        <Eye size={17} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
                    <Typography sx={{ color: "#94A3B8", fontSize: 13 }}>
                      No transactions found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filteredPayments.length}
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

      {/* Payment Details Dialog */}
      <Dialog
        open={Boolean(selectedPayment)}
        onClose={() => setSelectedPayment(null)}
        fullWidth
        maxWidth="sm"
      >
        {selectedPayment && (
          <>
            <DialogTitle>
              <Stack direction="row" sx={{justifyContent: "space-between", alignItems: "center"}}>
                <Box>
                  <Typography sx={{ fontSize: 18, fontWeight: 700 }}>
                    Payment Details
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: "#94A3B8" }}>
                    {selectedPayment.id}
                  </Typography>
                </Box>

                <IconButton onClick={() => setSelectedPayment(null)}>
                  <X size={19} />
                </IconButton>
              </Stack>
            </DialogTitle>

            <Divider />

            <DialogContent>
              <Stack spacing={2.5}>
                <Box sx={{ textAlign: "center", py: 1 }}>
                  <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                    Transaction Amount
                  </Typography>

                  <Typography sx={{ fontSize: 32, fontWeight: 700, color: "#111827" }}>
                    ₹{selectedPayment.amount}
                  </Typography>

                  <Chip
                    label={selectedPayment.status}
                    size="small"
                    sx={{
                      mt: 1,
                      color: statusStyles[selectedPayment.status].color,
                      backgroundColor: statusStyles[selectedPayment.status].bg,
                    }}
                  />
                </Box>

                <Divider />

                {[
                  ["Transaction ID", selectedPayment.id],
                  ["Booking ID", selectedPayment.bookingId],
                  ["Rider", selectedPayment.rider],
                  ["Rider Email", selectedPayment.email],
                  ["Driver", selectedPayment.driver],
                  ["Payment Method", selectedPayment.method],
                  ["Payment Reference", selectedPayment.reference],
                  ["Transaction Date", `${selectedPayment.date} · ${selectedPayment.time}`],
                ].map(([label, value]) => (
                  <Stack
                    key={label}
                    direction="row"
                    // justifyContent="space-between"
                    spacing={2}
                  >
                    <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                      {label}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#334155",
                        textAlign: "right",
                        wordBreak: "break-word",
                      }}
                    >
                      {value}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </DialogContent>

            <DialogActions sx={{ p: 2.5 }}>
              {selectedPayment.status === "Successful" && (
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => setRefundPayment(selectedPayment)}
                >
                  Initiate Refund
                </Button>
              )}

              <Button
                variant="contained"
                onClick={() => setSelectedPayment(null)}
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

      {/* Refund Confirmation */}
      <Dialog
        open={Boolean(refundPayment)}
        onClose={() => setRefundPayment(null)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Confirm Refund
        </DialogTitle>

        <DialogContent>
          <Typography sx={{ fontSize: 13, color: "#64748B" }}>
            Are you sure you want to mark transaction{" "}
            <strong>{refundPayment?.id}</strong> for ₹
            {refundPayment?.amount} as refunded?
          </Typography>

          <Typography sx={{ fontSize: 11, color: "#DC2626", mt: 2 }}>
            Demo only: this action does not transfer money or contact a payment gateway.
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setRefundPayment(null)} color="inherit">
            Cancel
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={handleRefund}
          >
            Confirm Refund
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Payments;
