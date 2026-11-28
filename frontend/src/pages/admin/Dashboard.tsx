
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Stack,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Chip,
} from "@mui/material";
import RideActivityChart from "./RideActivityChart";

const menuItems = [
  "Dashboard",
  "Users",
  "Drivers",
  "Rides",
  "Bookings",
  "Payments",
  "Safety & Complaints",
  "Reviews",
  "Reports & Analytics",
  "Settings",
];

const stats = [
  { title: "Total Users", value: "1,248" },
  { title: "Verified Drivers", value: "186" },
  { title: "Active Rides", value: "32" },
  { title: "Total Bookings", value: "560" },
];

const bookings = [
  {
    id: "SAN101",
    passenger: "Rahul Das",
    route: "Kolkata → Durgapur",
    driver: "Abcd",
    fare: "₹450",
    status: "Confirmed",
  },
  {
    id: "SAN102",
    passenger: "Priya Roy",
    route: "Kolkata → Siliguri",
    driver: "Abcd",
    fare: "₹850",
    status: "Pending",
  },
  {
    id: "SAN103",
    passenger: "Amit Paul",
    route: "Howrah → Kolkata",
    driver: "Abcd",
    fare: "₹120",
    status: "Completed",
  },
];

const AdminDashboard = () => {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F5F7FB" }}>

      <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>

        <Box sx={{ md: 4, mt: 9 }}>

          <Grid container spacing={3} sx={{ mb: 3 }}>
            {stats.map((stat) => (
                <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={stat.title}>
             
                <Card
                  elevation={0}
                  sx={{
                    border: "1px solid #E2E8F0",
                    borderRadius: 3,
                  }}
                >
                  <CardContent>
                    <Typography color="text.secondary" variant="body2">
                      {stat.title}
                    </Typography>
                    <Typography
                      variant="h4"
                      
                      sx={{ mt: 1, color: "#172554" }}
                    >
                      {stat.value}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Card
            elevation={0}
            sx={{ border: "1px solid #E2E8F0", borderRadius: 3 }}
          >
            <CardContent>
              {/* <Typography variant="h6" mb={2}>
                Recent Bookings
              </Typography> */}

              <Box sx={{ overflowX: "auto" }}>
                <Table sx={{ minWidth: 650 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Booking ID</TableCell>
                      <TableCell>Passenger</TableCell>
                      <TableCell>Route</TableCell>
                      <TableCell>Driver</TableCell>
                      <TableCell>Fare</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.id} hover>
                        <TableCell>{booking.id}</TableCell>
                        <TableCell>{booking.passenger}</TableCell>
                        <TableCell>{booking.route}</TableCell>
                        <TableCell>{booking.driver}</TableCell>
                        <TableCell>{booking.fare}</TableCell>
                        <TableCell>
                          <Chip
                            label={booking.status}
                            size="small"
                            color={
                              booking.status === "Confirmed"
                                ? "success"
                                : booking.status === "Pending"
                                  ? "warning"
                                  : "default"
                            }
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </CardContent>
          </Card>
        </Box>
        <RideActivityChart />
      </Box>
      
    </Box>

  );
}


export default AdminDashboard;