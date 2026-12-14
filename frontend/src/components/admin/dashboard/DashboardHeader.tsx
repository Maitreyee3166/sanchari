import { Grid, Typography } from "@mui/material";

import { useAppSelector } from "../../../hooks/useRedux";
import { dashboardStatsCards } from "../../../services/json/dashboardCard.input";
import DashboardStats from "./DashboardStats";;

const DashboardHeader = () => {
  const { error } = useAppSelector(
    (state) => state.adminDashboard
  );

  return (
    <Grid container spacing={2.2} sx={{ mb: 3 }}>

      {dashboardStatsCards.map((card) => (
        <Grid key={card.key} size={{ xs: 12, sm: 6, lg: 3 }}>
          <DashboardStats cardKey={card.key} />
        </Grid>
      ))}

      {error && (
        <Grid size={12}>
          <Typography color="error.main" variant="body2">
            {error}
          </Typography>
        </Grid>
      )}
    </Grid>
  );
};

export default DashboardHeader;