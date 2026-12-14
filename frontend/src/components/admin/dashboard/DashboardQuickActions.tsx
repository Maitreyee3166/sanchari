import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import { Zap, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { dashboardQuickActions } from "../../../services/json/dashboardCard.input";

const DashboardQuickActions = () => {
  const navigate = useNavigate();

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: 1,
        borderColor: "divider",
        borderRadius: 3.5,
        bgcolor: "background.paper",
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack
          spacing={1.2}
          sx={{
            mb: 2.5,
            direction: "row",
            alignItems: "center",
          }}
        >
          <Zap size={21} color="currentColor" />
          <Typography
            variant="h6"
            sx={{ fontWeight: 800, color: "text.primary" }}
          >
            Quick Actions
          </Typography>
        </Stack>

        {/* Actions */}
        <Stack spacing={1.2}>
          {dashboardQuickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Box
                key={action.title}
                onClick={() => navigate(action.path)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigate(action.path);
                  }
                }}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 2.5,
                  px: 1.8,
                  py: 1.35,
                  cursor: "pointer",
                  transition: "all 0.2s ease",

                  "&:hover": {
                    bgcolor: "primary.light",
                    borderColor: "primary.main",

                    "& .action-icon": {
                      color: "primary.dark",
                    },

                    "& .action-arrow": {
                      color: "primary.main",
                      transform: "translateX(3px)",
                    },
                  },
                }}
              >
                <Stack spacing={1.5}>
                  <Box
                    className="action-icon"
                    sx={{
                      color: "primary.main",
                      display: "flex",
                      transition: "color 0.2s ease",
                    }}
                  >
                    <Icon size={19} />
                  </Box>

                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 600,
                      color: "text.primary",
                    }}
                  >
                    {action.title}
                  </Typography>
                </Stack>

                <ChevronRight
                  className="action-arrow"
                  size={17}
                  color="currentColor"
                  style={{ transition: "all 0.2s ease" }}
                />
              </Box>
            );
          })}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default DashboardQuickActions;
