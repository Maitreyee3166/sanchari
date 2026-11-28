
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  TextField,
  InputAdornment,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

import {
  Search,
  Plus,
  AlertCircle,
  CheckCircle,
  Clock,
  MessageSquare,
} from "lucide-react";

import { useState } from "react";

const complaints = [
  {
    id: "CMP-1024",
    passenger: "Rahul Sharma",
    rideId: "RIDE-5012",
    category: "Passenger Behaviour",
    subject: "Inappropriate behaviour",
    date: "18 Nov 2026",
    status: "Resolved",
  },
  {
    id: "CMP-1025",
    passenger: "Priya Das",
    rideId: "RIDE-5018",
    category: "Payment Issue",
    subject: "Payment not received",
    date: "17 Nov 2026",
    status: "In Progress",
  },
  {
    id: "CMP-1026",
    passenger: "Amit Roy",
    rideId: "RIDE-5021",
    category: "Safety",
    subject: "Unsafe passenger conduct",
    date: "16 Nov 2026",
    status: "Pending",
  },
];

const DriverComplaints = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch =
      complaint.id.toLowerCase().includes(search.toLowerCase()) ||
      complaint.subject.toLowerCase().includes(search.toLowerCase()) ||
      complaint.passenger.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || complaint.status === status;

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (value: string) => {
    switch (value) {
      case "Resolved":
        return "success";
      case "In Progress":
        return "info";
      default:
        return "warning";
    }
  };

  return (
    <Box className="p-4 md:p-7 space-y-6">

      {/* Header */}
      <Box className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* <Box>
          <Typography variant="h4" color="#102A27">
            My Complaints
          </Typography>
          <Typography color="text.secondary">
            Manage and track your reported issues.
          </Typography>
        </Box> */}

        <Button
          variant="contained"
          startIcon={<Plus size={18} />}
          sx={{
            bgcolor: "#059669",
            borderRadius: "10px",
            textTransform: "none",
            px: 2.5,
            py: 1.2,
            mt: 3,
            "&:hover": { bgcolor: "#047857" },
          }}
        >
          Submit Complaint
        </Button>
      </Box>

      {/* Statistics */}
      <Box className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        {[
          {
            title: "Total Complaints",
            count: "12",
            icon: <MessageSquare />,
            color: "#0D9488",
          },
          {
            title: "Pending",
            count: "03",
            icon: <Clock />,
            color: "#D97706",
          },
          {
            title: "In Progress",
            count: "04",
            icon: <AlertCircle />,
            color: "#2563EB",
          },
          {
            title: "Resolved",
            count: "05",
            icon: <CheckCircle />,
            color: "#059669",
          },
        ].map((item) => (
          <Card
            key={item.title}
            elevation={0}
            sx={{
              border: "1px solid #E5E7EB",
              borderRadius: "16px",
            }}
          >
            <CardContent className="flex items-center justify-between">
              <Box>
                <Typography color="text.secondary" >
                  {item.title}
                </Typography>
                <Typography variant="h4" >
                  {item.count}
                </Typography>
              </Box>

              <Box
                sx={{
                  bgcolor: `${item.color}15`,
                  color: item.color,
                  p: 1.5,
                  borderRadius: "12px",
                }}
              >
                {item.icon}
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Complaint History */}
      <Card
        elevation={0}
        sx={{
          border: "1px solid #E5E7EB",
          borderRadius: "16px",
        }}
      >
        <CardContent className="p-4 md:p-6">

          <Box className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
            <Box>
              <Typography variant="h6" >
                Complaint History
              </Typography>
              <Typography color="text.secondary" >
                View all your submitted complaints.
              </Typography>
            </Box>

            <Box className="flex flex-col sm:flex-row gap-3">
              <TextField
                size="small"
                placeholder="Search complaints..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                // InputProps={{
                //   startAdornment: (
                //     <InputAdornment position="start">
                //       <Search size={18} />
                //     </InputAdornment>
                //   ),
                // }}
              />

              <TextField
                select
                size="small"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                sx={{ minWidth: 140 }}
              >
                <MenuItem value="All">All Status</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="In Progress">In Progress</MenuItem>
                <MenuItem value="Resolved">Resolved</MenuItem>
              </TextField>
            </Box>
          </Box>

          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                  <TableCell>Complaint ID</TableCell>
                  <TableCell>Passenger</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Subject</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredComplaints.map((complaint) => (
                  <TableRow key={complaint.id} hover>
                    <TableCell>
                      <Typography color="#059669">
                        {complaint.id}
                      </Typography>
                    </TableCell>

                    <TableCell>{complaint.passenger}</TableCell>
                    <TableCell>{complaint.category}</TableCell>
                    <TableCell>{complaint.subject}</TableCell>
                    <TableCell>{complaint.date}</TableCell>

                    <TableCell>
                      <Chip
                        label={complaint.status}
                        color={getStatusColor(complaint.status)}
                        size="small"
                      />
                    </TableCell>

                    <TableCell>
                      <Button
                        size="small"
                        sx={{
                          textTransform: "none",
                          color: "#059669",
                          fontWeight: 600,
                        }}
                      >
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}

                {filteredComplaints.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      No complaints found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

    </Box>
  );
};

export default DriverComplaints;
