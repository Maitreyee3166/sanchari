import {
  Box,
  Paper,
  Typography,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { setEarningsPeriod } from "../../../store/slice/earnings.slice";


const EarningsChart = () => {
  const dispatch = useAppDispatch();

  const { transactions, period } = useAppSelector(
    (state) => state.earnings
  );

  const now = new Date();

  const chartData = (() => {
    if (period === "weekly") {
      const days = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(now);
        date.setDate(now.getDate() - (6 - index));

        return {
          key: date.toDateString(),
          day: date.toLocaleDateString("en-IN", {
            weekday: "short",
          }),
          earnings: 0,
        };
      });

      transactions
        .filter((item) => item.paymentStatus === "paid")
        .forEach((item) => {
          const date = new Date(item.date);
          const day = days.find(
            (entry) => entry.key === date.toDateString()
          );

          if (day) day.earnings += item.amount;
        });

      return days;
    }

    const weeks = Array.from({ length: 4 }, (_, index) => ({
      day: `Week ${index + 1}`,
      earnings: 0,
    }));

    transactions
      .filter((item) => {
        const date = new Date(item.date);

        return (
          item.paymentStatus === "paid" &&
          date.getMonth() === now.getMonth() &&
          date.getFullYear() === now.getFullYear()
        );
      })
      .forEach((item) => {
        const date = new Date(item.date);
        const week = Math.min(
          Math.floor((date.getDate() - 1) / 7),
          3
        );

        weeks[week].earnings += item.amount;
      });

    return weeks;
  })();

  return (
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
            Track your verified earnings over time.
          </Typography>
        </Box>

        <FormControl size="small" sx={{ minWidth: 140 }}>
          <Select
            value={period}
            onChange={(event) =>
              dispatch(
                setEarningsPeriod(
                  event.target.value as "weekly" | "monthly"
                )
              )
            }
            sx={{ borderRadius: 2, fontSize: 13 }}
          >
            <MenuItem value="weekly">Last 7 Days</MenuItem>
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
              <linearGradient
                id="earningsGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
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
  );
};

export default EarningsChart;
