
import { Box, Paper, Stack, Typography } from "@mui/material";
import { dashboardStats } from "../../../services/json/driverDashboard.input";

const StatCard = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        border: "1px solid #E5E7EB",
        borderRadius: 3,
        height: "100%",
      }}
    >
      {dashboardStats.map((item) => {
        const Icon = item.icon;

        return (
          <Stack
            key={item.title}
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Box>
              <Typography sx={{ fontSize: 13, color: "#64748B" }}>
                {item.title}
              </Typography>

              <Typography sx={{ mt: 1, fontSize: 27, fontWeight: 700 }}>
                {item.value}
              </Typography>
            </Box>

            <Box
              sx={{
                p: 1.2,
                borderRadius: 2,
                bgcolor: item.bg,
                color: item.color,
                display: "flex",
              }}
            >
              <Icon size={21} />
            </Box>
          </Stack>
        );
      })}
    </Paper>
  );
};

export default StatCard;
