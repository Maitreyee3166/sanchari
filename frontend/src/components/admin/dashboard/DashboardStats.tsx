import { Box, Card, CardContent, Typography } from "@mui/material";
import type { FC } from "react";

import { useAppSelector } from "../../../hooks/useRedux";

import { dashboardStatsCards } from "../../../services/json/dashboardCard.input";
import type { DashboardStatsProps } from "../../../types/interface/admin/dashboard.interface";

const DashboardStats: FC<DashboardStatsProps> = ({ cardKey }) => {
  const { stats } = useAppSelector((state) => state.adminDashboard);

  const card = dashboardStatsCards.find((item) => item.key === cardKey);

  if (!card) return null;

  const Icon = card.icon;
  const value = stats?.[card.key] ?? 0;

  return (
    <Card>
      <CardContent>
        <Box
          sx={{
            display: "flex",
            gap: 28,
          }}
        >
          <Typography variant="h4" sx={{ mt: 1, mb: 2, fontWeight: 700 }}>
            {Number(value).toLocaleString("en-IN")}
          </Typography>

          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 1,
              bgcolor: card.bg,
              color: card.color,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon size={23} />
          </Box>
        </Box>

        <Typography variant="body2" color="text.secondary">
          {card.title}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default DashboardStats;
