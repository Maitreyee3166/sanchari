import { Box, Card, CardContent, Stack, Typography } from "@mui/material";

import { useTheme } from "@mui/material/styles";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { useAppSelector } from "../../../hooks/useRedux";

const RideActivityChart = () => {
  const theme = useTheme();

  const { rideActivity, isLoading, error } = useAppSelector(
    (state) => state.adminDashboard,
  );

  return (
    <Card
      elevation={0}
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
        bgcolor: "background.paper",
        boxShadow: 1,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Chart */}
        <Box sx={{ height: 240, width: "100%" }}>
          {isLoading && rideActivity.length === 0 ? (
            <Stack
              sx={{
                height: "100%",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Loading ride activity...
              </Typography>
            </Stack>
          ) : error ? (
            <Stack
              sx={{
                height: "100%",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography variant="body2" color="error.main">
                {error}
              </Typography>
            </Stack>
          ) : rideActivity.length === 0 ? (
            <Stack
              sx={{
                height: "100%",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography variant="body2" color="text.secondary">
                No ride activity available.
              </Typography>
            </Stack>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={rideActivity}
                margin={{
                  top: 10,
                  right: 10,
                  left: -15,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient id="rideGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={theme.palette.primary.main}
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor={theme.palette.primary.main}
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={theme.palette.divider}
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: theme.palette.text.secondary,
                    fontSize: 12,
                  }}
                  dy={10}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                  tick={{
                    fill: theme.palette.text.secondary,
                    fontSize: 12,
                  }}
                />

                <Tooltip
                  contentStyle={{
                    borderRadius: 10,
                    border: `1px solid ${theme.palette.divider}`,
                    fontSize: 13,
                    backgroundColor: theme.palette.background.paper,
                    color: theme.palette.text.primary,
                  }}
                  formatter={(value) => [
                    `${value ?? 0} rides`,
                    "Ride Activity",
                  ]}
                />

                <Area
                  type="monotone"
                  dataKey="rides"
                  stroke={theme.palette.primary.main}
                  strokeWidth={3}
                  fill="url(#rideGradient)"
                  activeDot={{
                    r: 6,
                    fill: theme.palette.primary.main,
                    stroke: theme.palette.background.paper,
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default RideActivityChart;
