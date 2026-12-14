import { Card, Stack } from "@mui/material";

import RecentBookingsHeader from "./RecentBookingsHeader";
import RecentBookingsTable from "./RecentBookingsTable";

const RecentBookings = () => {
  return (
    <Card
      elevation={0}
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: 3.5,
        bgcolor: "background.paper",
        overflow: "hidden",
      }}
    >
      <Stack>
        <RecentBookingsHeader />
        <RecentBookingsTable />
      </Stack>
    </Card>
  );
};

export default RecentBookings;
