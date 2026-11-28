
import { useMemo, useState } from "react";

import {
  Box,
  Typography,
  Paper,
  Button,
  Chip,
  Stack,
  Divider,
  FormControl,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  InputAdornment,
} from "@mui/material";

import {
  Wallet,
  IndianRupee,
  TrendingUp,
  CarFront,
  ArrowDownToLine,
  ArrowUpRight,
  ArrowDownLeft,
  CalendarDays,
  Clock,
  CheckCircle2,
  CreditCard,
  Download,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Transaction {
  id: string;
  rideId: string;
  passenger: string;
  date: string;
  amount: number;
  method: string;
  status: "Completed" | "Pending";
}

const weeklyData = [
  { day: "Mon", earnings: 650 },
  { day: "Tue", earnings: 850 },
  { day: "Wed", earnings: 520 },
  { day: "Thu", earnings: 1100 },
  { day: "Fri", earnings: 950 },
  { day: "Sat", earnings: 1450 },
  { day: "Sun", earnings: 900 },
];

const monthlyData = [
  { day: "Week 1", earnings: 4200 },
  { day: "Week 2", earnings: 5100 },
  { day: "Week 3", earnings: 4600 },
  { day: "Week 4", earnings: 5500 },
];

const initialTransactions: Transaction[] = [
  {
    id: "TXN-1001",
    rideId: "RIDE-1001",
    passenger: "Priya Das",
    date: "19 Nov 2026",
    amount: 120,
    method: "UPI",
    status: "Completed",
  },
  {
    id: "TXN-1002",
    rideId: "RIDE-1002",
    passenger: "Amit Roy",
    date: "19 Nov 2026",
    amount: 180,
    method: "UPI",
    status: "Completed",
  },
  {
    id: "TXN-1003",
    rideId: "RIDE-1003",
    passenger: "Sneha Paul",
    date: "18 Nov 2026",
    amount: 95,
    method: "Wallet",
    status: "Pending",
  },
  {
    id: "TXN-1004",
    rideId: "RIDE-1004",
    passenger: "Rahul Sen",
    date: "17 Nov 2026",
    amount: 85,
    method: "UPI",
    status: "Completed",
  },
  {
    id: "TXN-1005",
    rideId: "RIDE-1005",
    passenger: "Ananya Roy",
    date: "16 Nov 2026",
    amount: 140,
    method: "Cash",
    status: "Completed",
  },
  {
    id: "TXN-1006",
    rideId: "RIDE-1006",
    passenger: "Moumita Roy",
    date: "15 Nov 2026",
    amount: 110,
    method: "UPI",
    status: "Completed",
  },
];

const Earnings = () => {
  const [period, setPeriod] = useState("weekly");
  const [transactions] = useState(initialTransactions);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Bank Account");

  const chartData = period === "weekly" ? weeklyData : monthlyData;

  const totalEarnings = transactions
    .filter((t) => t.status === "Completed")
    .reduce((sum, t) => sum + t.amount, 0);

  const pendingAmount = transactions
    .filter((t) => t.status === "Pending")
    .reduce((sum, t) => sum + t.amount, 0);

  const stats = [
    {
      title: "Total Earnings",
      value: "₹18,450",
      subtitle: "+12.5% from last month",
      icon: <IndianRupee size={22} />,
      color: "#059669",
      bg: "#ecfdf5",
    },
    {
      title: "Available Balance",
      value: "₹8,250",
      subtitle: "Ready to withdraw",
      icon: <Wallet size={22} />,
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      title: "Pending Payments",
      value: `₹${pendingAmount}`,
      subtitle: "Awaiting confirmation",
      icon: <Clock size={22} />,
      color: "#d97706",
      bg: "#fffbeb",
    },
    {
      title: "Completed Rides",
      value: "128",
      subtitle: "Across all trips",
      icon: <CarFront size={22} />,
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
  ];

  const handleWithdraw = () => {
    if (!amount || Number(amount) <= 0) return;

    if (Number(amount) > 8250) {
      alert("Insufficient available balance.");
      return;
    }

    alert(
      `Withdrawal request of ₹${amount} submitted through ${paymentMethod}.`
    );

    setAmount("");
    setWithdrawOpen(false);
  };

  const handleExport = () => {
    const headers = [
      "Transaction ID",
      "Ride ID",
      "Passenger",
      "Date",
      "Amount",
      "Method",
      "Status",
    ];

    const rows = transactions.map((t) => [
      t.id,
      t.rideId,
      t.passenger,
      t.date,
      t.amount,
      t.method,
      t.status,
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${value}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "driver-earnings.csv";
    link.click();

    URL.revokeObjectURL(url);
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
            Earnings & Payments
          </Typography>

          <Typography sx={{ color: "#64748b", fontSize: 14, mt: 0.5 }}>
            Track your income, payouts and ride transactions.
          </Typography>
        </Box> */}

        <Button
          variant="outlined"
          startIcon={<Download size={17} />}
          onClick={handleExport}
          sx={{
            borderColor: "#cbd5e1",
            color: "#475569",
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
          }}
        >
          Export Report
        </Button>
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
        {stats.map((item) => (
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
                fontSize: { xs: 19, sm: 24 },
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              {item.value}
            </Typography>

            <Typography sx={{ fontSize: 12, color: "#64748b", mt: 0.5 }}>
              {item.title}
            </Typography>

            <Typography
              sx={{
                fontSize: 10,
                color: item.color,
                mt: 1,
                fontWeight: 600,
              }}
            >
              {item.subtitle}
            </Typography>
          </Paper>
        ))}
      </Box>

      {/* Wallet card and payout */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" },
          gap: 2.5,
          mb: 4,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 3,
            background: "linear-gradient(120deg, #047857, #059669, #10b981)",
            color: "#fff",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              width: 180,
              height: 180,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.08)",
              right: -50,
              top: -70,
            }}
          />

          <Box
            sx={{
              position: "absolute",
              width: 130,
              height: 130,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.07)",
              right: 50,
              bottom: -90,
            }}
          />

          <Stack direction="row" sx={{justifyContent: "space-between"}}>
            <Box>
              <Typography sx={{ fontSize: 13, color: "#d1fae5" }}>
                Available Wallet Balance
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: 32, sm: 40 },
                  fontWeight: 800,
                  mt: 1,
                }}
              >
                ₹8,250.00
              </Typography>
            </Box>

            <Wallet size={30} color="#d1fae5" />
          </Stack>

          <Typography sx={{ fontSize: 12, color: "#d1fae5", mt: 1 }}>
            Your earnings are ready for withdrawal.
          </Typography>

          <Button
            variant="contained"
            startIcon={<ArrowDownToLine size={17} />}
            onClick={() => setWithdrawOpen(true)}
            sx={{
              mt: 3,
              bgcolor: "#fff",
              color: "#047857",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2,
              px: 3,
              "&:hover": { bgcolor: "#ecfdf5" },
            }}
          >
            Withdraw Money
          </Button>
        </Paper>

        {/* Payment details */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: "1px solid #e2e8f0",
            borderRadius: 3,
          }}
        >
          <Typography sx={{ fontWeight: 800, fontSize: 16, mb: 2 }}>
            Payout Details
          </Typography>

          <Stack spacing={2.5}>
            <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  bgcolor: "#eff6ff",
                  color: "#2563eb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CreditCard size={20} />
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
                  Linked Bank Account
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
                  HDFC Bank ···· 4582
                </Typography>
              </Box>

              <Chip
                label="Verified"
                size="small"
                sx={{
                  bgcolor: "#ecfdf5",
                  color: "#059669",
                  fontWeight: 600,
                }}
              />
            </Box>

            <Divider />

            <Box>
              <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
                Last Payout
              </Typography>
              <Typography sx={{ fontSize: 20, fontWeight: 800, mt: 0.5 }}>
                ₹3,450
              </Typography>
              <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                15 Nov 2026
              </Typography>
            </Box>

            <Box>
              <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
                Next Payout
              </Typography>
              <Typography sx={{ fontWeight: 700, mt: 0.5 }}>
                22 Nov 2026
              </Typography>
              <Typography sx={{ fontSize: 11, color: "#64748b" }}>
                Scheduled payout · Demo data
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Box>

      {/* Earnings chart */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3 },
          border: "1px solid #e2e8f0",
          borderRadius: 3,
          mb: 4,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            mb: 3,
          }}
        >
          <Box>
            <Typography sx={{ fontSize: 17, fontWeight: 800 }}>
              Earnings Overview
            </Typography>
            <Typography sx={{ fontSize: 12, color: "#94a3b8", mt: 0.5 }}>
              Track how much you earn over time.
            </Typography>
          </Box>

          <FormControl size="small" sx={{ minWidth: 140 }}>
            <Select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              sx={{ borderRadius: 2, fontSize: 13 }}
            >
              <MenuItem value="weekly">This Week</MenuItem>
              <MenuItem value="monthly">This Month</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ height: 290, width: "100%" }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            >
              <defs>
                <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="4 4"
                vertical={false}
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 12 }}
                dy={10}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 11 }}
              />

              <Tooltip
                formatter={(value) => [
                  `₹${Number(value).toLocaleString("en-IN")}`,
                  "Earnings",
                ]}
                contentStyle={{
                  borderRadius: 10,
                  border: "1px solid #e2e8f0",
                }}
              />

              <Area
                type="monotone"
                dataKey="earnings"
                stroke="#059669"
                strokeWidth={3}
                fill="url(#earningsGradient)"
                activeDot={{ r: 6, fill: "#059669" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </Paper>

      {/* Earnings breakdown */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 2.5,
          mb: 4,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: "1px solid #e2e8f0",
            borderRadius: 3,
          }}
        >
          <Typography sx={{ fontWeight: 800, mb: 3 }}>
            Earnings Breakdown
          </Typography>

          {[
            {
              title: "Ride Earnings",
              value: "₹15,800",
              percent: 86,
              color: "#059669",
            },
            {
              title: "Incentives & Bonuses",
              value: "₹1,850",
              percent: 10,
              color: "#2563eb",
            },
            {
              title: "Other Earnings",
              value: "₹800",
              percent: 4,
              color: "#d97706",
            },
          ].map((item) => (
            <Box key={item.title} sx={{ mb: 2.5 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 1,
                }}
              >
                <Typography sx={{ fontSize: 13, color: "#475569" }}>
                  {item.title}
                </Typography>
                <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
                  {item.value}
                </Typography>
              </Box>

              <Box
                sx={{
                  height: 8,
                  bgcolor: "#f1f5f9",
                  borderRadius: 5,
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    width: `${item.percent}%`,
                    height: "100%",
                    bgcolor: item.color,
                    borderRadius: 5,
                  }}
                />
              </Box>
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography sx={{ fontWeight: 700 }}>Total Earnings</Typography>
            <Typography sx={{ fontWeight: 800, color: "#059669" }}>
              ₹18,450
            </Typography>
          </Box>
        </Paper>

        {/* Performance card */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: "1px solid #e2e8f0",
            borderRadius: 3,
          }}
        >
          <Typography sx={{ fontWeight: 800, mb: 3 }}>
            Your Performance
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 2,
            }}
          >
            {[
              { title: "Average per Ride", value: "₹144" },
              { title: "This Month's Rides", value: "128" },
              { title: "Average Rating", value: "4.8 ★" },
              { title: "Completion Rate", value: "95%" },
            ].map((item) => (
              <Box
                key={item.title}
                sx={{
                  bgcolor: "#f8fafc",
                  borderRadius: 2,
                  p: 2,
                }}
              >
                <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                  {item.title}
                </Typography>
                <Typography
                  sx={{ fontSize: 22, fontWeight: 800, color: "#0f172a", mt: 1 }}
                >
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Paper>
      </Box>

      {/* Transactions */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #e2e8f0",
          borderRadius: 3,
          overflow: "hidden",
          mb: 4,
        }}
      >
        <Box
          sx={{
            p: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: 17 }}>
              Recent Transactions
            </Typography>
            <Typography sx={{ fontSize: 12, color: "#94a3b8", mt: 0.5 }}>
              Your recent ride payments and earnings.
            </Typography>
          </Box>

          <Button
            onClick={handleExport}
            startIcon={<Download size={16} />}
            sx={{
              color: "#059669",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Download CSV
          </Button>
        </Box>

        <Divider />

        <Box sx={{ overflowX: "auto" }}>
          <Box sx={{ minWidth: 720 }}>
            {/* Table heading */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1.2fr 1.2fr 1fr 1fr 0.8fr",
                gap: 2,
                px: 3,
                py: 2,
                bgcolor: "#f8fafc",
              }}
            >
              {["Transaction", "Passenger", "Date", "Method", "Amount"].map(
                (heading) => (
                  <Typography
                    key={heading}
                    sx={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: "#64748b",
                    }}
                  >
                    {heading.toUpperCase()}
                  </Typography>
                )
              )}
            </Box>

            {transactions.map((transaction) => (
              <Box
                key={transaction.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1.2fr 1.2fr 1fr 1fr 0.8fr",
                  gap: 2,
                  alignItems: "center",
                  px: 3,
                  py: 2,
                  borderTop: "1px solid #f1f5f9",
                }}
              >
                <Box>
                  <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
                    {transaction.id}
                  </Typography>
                  <Typography sx={{ fontSize: 10, color: "#94a3b8" }}>
                    {transaction.rideId}
                  </Typography>
                  <Chip
                    size="small"
                    label={transaction.status}
                    sx={{
                      mt: 0.5,
                      height: 21,
                      fontSize: 10,
                      bgcolor:
                        transaction.status === "Completed"
                          ? "#ecfdf5"
                          : "#fffbeb",
                      color:
                        transaction.status === "Completed"
                          ? "#059669"
                          : "#d97706",
                    }}
                  />
                </Box>

                <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                  {transaction.passenger}
                </Typography>

                <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                  {transaction.date}
                </Typography>

                <Typography sx={{ fontSize: 12, color: "#475569" }}>
                  {transaction.method}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 800,
                    color: "#059669",
                  }}
                >
                  +₹{transaction.amount}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Paper>

      {/* Withdrawal dialog */}
      <Dialog
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle sx={{ fontWeight: 800 }}>
          Withdraw Earnings
        </DialogTitle>

        <DialogContent>
          <Box
            sx={{
              bgcolor: "#ecfdf5",
              borderRadius: 2,
              p: 2,
              mb: 3,
              mt: 1,
            }}
          >
            <Typography sx={{ fontSize: 12, color: "#047857" }}>
              Available Balance
            </Typography>
            <Typography
              sx={{ fontSize: 26, fontWeight: 800, color: "#059669" }}
            >
              ₹8,250
            </Typography>
          </Box>

          <Typography sx={{ fontSize: 13, fontWeight: 600, mb: 1 }}>
            Withdrawal Amount
          </Typography>

          <TextField
            fullWidth
            size="small"
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <IndianRupee size={17} />
                  </InputAdornment>
                ),
              },
              htmlInput: {
                min: 1,
                max: 8250,
              },
            }}
          />

          <Typography sx={{ fontSize: 13, fontWeight: 600, mt: 3, mb: 1 }}>
            Withdraw To
          </Typography>

          <FormControl fullWidth size="small">
            <Select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              sx={{ borderRadius: 2 }}
            >
              <MenuItem value="Bank Account">
                HDFC Bank ···· 4582
              </MenuItem>
              <MenuItem value="UPI">
                UPI Account
              </MenuItem>
            </Select>
          </FormControl>

          <Typography sx={{ fontSize: 11, color: "#94a3b8", mt: 2 }}>
            Withdrawal requests are subject to payout verification.
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => setWithdrawOpen(false)}
            sx={{ color: "#64748b", textTransform: "none" }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            disabled={
              !amount ||
              Number(amount) <= 0 ||
              Number(amount) > 8250
            }
            onClick={handleWithdraw}
            sx={{
              bgcolor: "#059669",
              textTransform: "none",
              boxShadow: "none",
              "&:hover": { bgcolor: "#047857", boxShadow: "none" },
            }}
          >
            Request Withdrawal
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Earnings;
