
import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Grid,
  Select,
  MenuItem,
  FormControl,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Divider,
} from "@mui/material";

import type { SelectChangeEvent } from "@mui/material";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import {
  Users,
  CarFront,
  IndianRupee,
  MapPin,
  TrendingUp,
  TrendingDown,
  CalendarDays,
  Star,
  ShieldAlert,
} from "lucide-react";

// Types
type Period = "7days" | "30days" | "90days" | "year";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: React.ReactNode;
  description: string;
}

// Sample chart data
const revenueData: Record<Period, { name: string; revenue: number }[]> = {
  "7days": [
    { name: "Mon", revenue: 4200 },
    { name: "Tue", revenue: 5200 },
    { name: "Wed", revenue: 3800 },
    { name: "Thu", revenue: 6500 },
    { name: "Fri", revenue: 7200 },
    { name: "Sat", revenue: 8900 },
    { name: "Sun", revenue: 7600 },
  ],
  "30days": [
    { name: "Week 1", revenue: 18000 },
    { name: "Week 2", revenue: 24000 },
    { name: "Week 3", revenue: 21000 },
    { name: "Week 4", revenue: 32000 },
  ],
  "90days": [
    { name: "Sep", revenue: 65000 },
    { name: "Oct", revenue: 78000 },
    { name: "Nov", revenue: 95000 },
  ],
  year: [
    { name: "Jan", revenue: 45000 },
    { name: "Feb", revenue: 52000 },
    { name: "Mar", revenue: 48000 },
    { name: "Apr", revenue: 65000 },
    { name: "May", revenue: 72000 },
    { name: "Jun", revenue: 68000 },
    { name: "Jul", revenue: 85000 },
    { name: "Aug", revenue: 79000 },
    { name: "Sep", revenue: 92000 },
    { name: "Oct", revenue: 105000 },
    { name: "Nov", revenue: 115000 },
    { name: "Dec", revenue: 120000 },
  ],
};

const rideData = [
  { name: "Mon", completed: 120, cancelled: 18 },
  { name: "Tue", completed: 145, cancelled: 22 },
  { name: "Wed", completed: 110, cancelled: 15 },
  { name: "Thu", completed: 180, cancelled: 25 },
  { name: "Fri", completed: 210, cancelled: 30 },
  { name: "Sat", completed: 260, cancelled: 35 },
  { name: "Sun", completed: 230, cancelled: 28 },
];

const rideStatusData = [
  { name: "Completed", value: 68, color: "#10B981" },
  { name: "Ongoing", value: 12, color: "#3B82F6" },
  { name: "Cancelled", value: 14, color: "#EF4444" },
  { name: "Pending", value: 6, color: "#F59E0B" },
];

const topRoutes = [
  {
    route: "Kolkata → Salt Lake",
    rides: 1240,
    revenue: "₹48,500",
    growth: "+18%",
  },
  {
    route: "Howrah → Esplanade",
    rides: 980,
    revenue: "₹36,200",
    growth: "+12%",
  },
  {
    route: "Park Street → New Town",
    rides: 850,
    revenue: "₹32,800",
    growth: "+15%",
  },
  {
    route: "Dum Dum → Sealdah",
    rides: 720,
    revenue: "₹26,400",
    growth: "+8%",
  },
];

// Reusable stat card
const StatCard = ({
  title,
  value,
  change,
  positive,
  icon,
  description,
}: StatCardProps) => (
  <Paper
    elevation={0}
    sx={{
      p: 2.5,
      height: "100%",
      border: "1px solid #E5E7EB",
      borderRadius: 3,
      backgroundColor: "#FFFFFF",
    }}
  >
    <Stack
      direction="row"
    //   justifyContent="space-between"
    //   alignItems="center"
    >
      <Typography sx={{ color: "#64748B", fontSize: 13, fontWeight: 500 }}>
        {title}
      </Typography>

      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ECFDF5",
          color: "#059669",
        }}
      >
        {icon}
      </Box>
    </Stack>

    <Typography
      sx={{
        mt: 2,
        fontSize: 25,
        fontWeight: 700,
        color: "#111827",
      }}
    >
      {value}
    </Typography>

    <Stack direction="row" spacing={0.7} sx={{ mt: 1 }}>
      {positive ? (
        <TrendingUp size={15} color="#059669" />
      ) : (
        <TrendingDown size={15} color="#DC2626" />
      )}

      <Typography
        sx={{
          fontSize: 12,
          fontWeight: 600,
          color: positive ? "#059669" : "#DC2626",
        }}
      >
        {change}
      </Typography>

      <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
        {description}
      </Typography>
    </Stack>
  </Paper>
);

const ReportsAnalytics = () => {
  const [period, setPeriod] = useState<Period>("30days");

  const handlePeriodChange = (event: SelectChangeEvent) => {
    setPeriod(event.target.value as Period);
  };

  return (
    <Box sx={{ p: { md: 3 }, backgroundColor: "#F8FAFC", minHeight: "100vh", mt: "45px" }}>
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        // justifyContent="space-between"
        // alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        {/* <Box>
          <Typography sx={{ fontSize: 25, fontWeight: 700, color: "#111827" }}>
            Reports & Analytics
          </Typography>
          <Typography sx={{ color: "#64748B", fontSize: 13, mt: 0.5 }}>
            Monitor your platform performance and business growth.
          </Typography>
        </Box> */}

        <FormControl size="small" sx={{ minWidth: 160 }}>
          <Select
            value={period}
            onChange={handlePeriodChange}
            sx={{
              backgroundColor: "#FFFFFF",
              borderRadius: 2,
              fontSize: 13,
            }}
          >
            <MenuItem value="7days">Last 7 days</MenuItem>
            <MenuItem value="30days">Last 30 days</MenuItem>
            <MenuItem value="90days">Last 90 days</MenuItem>
            <MenuItem value="year">This year</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      {/* Overview Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Revenue"
            value="₹2,45,800"
            change="+12.5%"
            positive
            description="vs previous period"
            icon={<IndianRupee size={21} />}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Rides"
            value="8,540"
            change="+8.2%"
            positive
            description="vs previous period"
            icon={<CarFront size={21} />}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Users"
            value="4,280"
            change="+15.4%"
            positive
            description="vs previous period"
            icon={<Users size={21} />}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Average Ride Fare"
            value="₹185"
            change="-2.4%"
            positive={false}
            description="vs previous period"
            icon={<IndianRupee size={21} />}
          />
        </Grid>
      </Grid>

      {/* Revenue Chart */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              border: "1px solid #E5E7EB",
              borderRadius: 3,
            }}
          >
            <Box sx={{ mb: 3 }}>
              <Typography sx={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>
                Revenue Overview
              </Typography>
              <Typography sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5 }}>
                Revenue generated from completed rides
              </Typography>
            </Box>

            <Box sx={{ width: "100%", height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData[period]}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(value) => [`₹${value}`, "Revenue"]} />

                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#059669"
                    strokeWidth={2.5}
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Ride Status */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              height: "100%",
              border: "1px solid #E5E7EB",
              borderRadius: 3,
            }}
          >
            <Typography sx={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>
              Ride Status
            </Typography>
            <Typography sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5 }}>
              Overall ride distribution
            </Typography>

            <Box sx={{ width: "100%", height: 245, mt: 1 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={rideStatusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={90}
                    paddingAngle={4}
                  >
                    {rideStatusData.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, "Rides"]} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Ride Activity */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          mb: 3,
          border: "1px solid #E5E7EB",
          borderRadius: 3,
        }}
      >
        <Typography sx={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>
          Ride Activity
        </Typography>
        <Typography sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5, mb: 3 }}>
          Completed and cancelled rides throughout the week
        </Typography>

        <Box sx={{ width: "100%", height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rideData} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />

              <Bar
                dataKey="completed"
                name="Completed Rides"
                fill="#10B981"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="cancelled"
                name="Cancelled Rides"
                fill="#F87171"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Paper>

      {/* Performance Summary */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Paper elevation={0} sx={{ p: 2.5, border: "1px solid #E5E7EB", borderRadius: 3 }}>
            <Stack direction="row" spacing={1.5} >
              <Box sx={{ p: 1.2, borderRadius: 2, bgcolor: "#EFF6FF", color: "#2563EB" }}>
                <MapPin size={20} />
              </Box>
              <Box>
                <Typography sx={{ fontSize: 12, color: "#64748B" }}>Popular Routes</Typography>
                <Typography sx={{ fontSize: 22, fontWeight: 700 }}>124</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Paper elevation={0} sx={{ p: 2.5, border: "1px solid #E5E7EB", borderRadius: 3 }}>
            <Stack direction="row" spacing={1.5} >
              <Box sx={{ p: 1.2, borderRadius: 2, bgcolor: "#FEF3C7", color: "#D97706" }}>
                <Star size={20} />
              </Box>
              <Box>
                <Typography sx={{ fontSize: 12, color: "#64748B" }}>Average Rating</Typography>
                <Typography sx={{ fontSize: 22, fontWeight: 700 }}>4.8 / 5</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Paper elevation={0} sx={{ p: 2.5, border: "1px solid #E5E7EB", borderRadius: 3 }}>
            <Stack direction="row" spacing={1.5} >
              <Box sx={{ p: 1.2, borderRadius: 2, bgcolor: "#FEE2E2", color: "#DC2626" }}>
                <ShieldAlert size={20} />
              </Box>
              <Box>
                <Typography sx={{ fontSize: 12, color: "#64748B" }}>Safety Reports</Typography>
                <Typography sx={{ fontSize: 22, fontWeight: 700 }}>28</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Paper elevation={0} sx={{ p: 2.5, border: "1px solid #E5E7EB", borderRadius: 3 }}>
            <Stack direction="row" spacing={1.5} >
              <Box sx={{ p: 1.2, borderRadius: 2, bgcolor: "#ECFDF5", color: "#059669" }}>
                <CalendarDays size={20} />
              </Box>
              <Box>
                <Typography sx={{ fontSize: 12, color: "#64748B" }}>Ride Completion</Typography>
                <Typography sx={{ fontSize: 22, fontWeight: 700 }}>92.4%</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {/* Top Routes Table */}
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
            Top Performing Routes
          </Typography>
          <Typography sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5 }}>
            Most frequently booked routes on Sanchari
          </Typography>
        </Box>

        <Divider />

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#F8FAFC" }}>
                {["Route", "Total Rides", "Revenue", "Growth"].map((heading) => (
                  <TableCell
                    key={heading}
                    sx={{ fontWeight: 700, color: "#64748B", fontSize: 12 }}
                  >
                    {heading}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {topRoutes.map((route) => (
                <TableRow key={route.route} hover>
                  <TableCell sx={{ fontSize: 13, fontWeight: 600, color: "#334155" }}>
                    {route.route}
                  </TableCell>

                  <TableCell sx={{ fontSize: 13 }}>
                    {route.rides.toLocaleString()}
                  </TableCell>

                  <TableCell sx={{ fontSize: 13, fontWeight: 600 }}>
                    {route.revenue}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={route.growth}
                      size="small"
                      sx={{
                        color: "#059669",
                        backgroundColor: "#ECFDF5",
                        fontWeight: 600,
                        fontSize: 11,
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Typography sx={{ fontSize: 11, color: "#94A3B8", mt: 2 }}>
        * Sample analytics data for demonstration. Connect your backend APIs for live reports.
      </Typography>
    </Box>
  );
};

export default ReportsAnalytics;
