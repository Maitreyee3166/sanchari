import {
  Box,
  Button,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { dashboardQuickActions } from "../../../services/json/driverDashboard.input";

const DashboardQuickActions = () => {
  const navigate = useNavigate();

  return (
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
        Quick Actions
      </Typography>

      <Typography sx={{ fontSize: 12, color: "#94A3B8", mt: 0.5, mb: 2.5 }}>
        Manage your driving activity
      </Typography>

      <Stack spacing={1.5}>
        {dashboardQuickActions.map((action) => {
          const Icon = action.icon;

          return (
            <Button
              key={action.title}
              fullWidth
              onClick={() => navigate(action.path)}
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
                  <Icon size={20} />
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
          );
        })}
      </Stack>
    </Paper>
  );
};

export default DashboardQuickActions;

