
import { useMemo, useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Chip,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  Search,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Trash2,
  Phone,
  MapPin,
  MessageSquare,
  Siren,
} from "lucide-react";

interface Complaint {
  id: number;
  reporter: string;
  against: string;
  category:
    | "Harassment"
    | "Unsafe Driving"
    | "Misbehavior"
    | "Payment Issue"
    | "Other";
  description: string;
  date: string;
  location: string;
  priority: "High" | "Medium" | "Low";
  status: "Pending" | "Under Review" | "Resolved" | "Rejected";
}

const initialComplaints: Complaint[] = [
  {
    id: 1001,
    reporter: "Priya Das",
    against: "Rahul Sharma",
    category: "Harassment",
    description:
      "Reported inappropriate behavior during the shared ride.",
    date: "18 Nov 2026",
    location: "Salt Lake, Kolkata",
    priority: "High",
    status: "Pending",
  },
  {
    id: 1002,
    reporter: "Ananya Sen",
    against: "Amit Roy",
    category: "Unsafe Driving",
    description:
      "Driver was overspeeding and driving carelessly.",
    date: "17 Nov 2026",
    location: "New Town, Kolkata",
    priority: "High",
    status: "Under Review",
  },
  {
    id: 1003,
    reporter: "Arjun Singh",
    against: "Sourav Das",
    category: "Misbehavior",
    description:
      "Driver behaved rudely during the pickup.",
    date: "16 Nov 2026",
    location: "Howrah, Kolkata",
    priority: "Medium",
    status: "Resolved",
  },
  {
    id: 1004,
    reporter: "Sneha Paul",
    against: "Vikash Kumar",
    category: "Payment Issue",
    description:
      "Reported an incorrect fare charged after the ride.",
    date: "15 Nov 2026",
    location: "Garia, Kolkata",
    priority: "Low",
    status: "Pending",
  },
  {
    id: 1005,
    reporter: "Rahul Sharma",
    against: "Unknown",
    category: "Other",
    description:
      "Reported a suspicious account contacting users.",
    date: "14 Nov 2026",
    location: "Park Street, Kolkata",
    priority: "Medium",
    status: "Rejected",
  },
  {
    id: 1006,
    reporter: "Moumita Roy",
    against: "Amit Roy",
    category: "Unsafe Driving",
    description:
      "Driver ignored traffic signals during the journey.",
    date: "13 Nov 2026",
    location: "Esplanade, Kolkata",
    priority: "High",
    status: "Pending",
  },
];

const SafetyAndComplaints = () => {
  const [complaints, setComplaints] =
    useState<Complaint[]>(initialComplaints);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selectedComplaint, setSelectedComplaint] =
    useState<Complaint | null>(null);

  const pendingCount = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const reviewCount = complaints.filter(
    (item) => item.status === "Under Review"
  ).length;

  const resolvedCount = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  const highPriorityCount = complaints.filter(
    (item) =>
      item.priority === "High" &&
      item.status !== "Resolved" &&
      item.status !== "Rejected"
  ).length;

  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        item.reporter.toLowerCase().includes(searchText) ||
        item.against.toLowerCase().includes(searchText) ||
        item.category.toLowerCase().includes(searchText) ||
        item.location.toLowerCase().includes(searchText) ||
        String(item.id).includes(searchText);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || item.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [complaints, search, statusFilter, priorityFilter]);

  const updateStatus = (
    id: number,
    status: Complaint["status"]
  ) => {
    setComplaints((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );

    setSelectedComplaint((prev) =>
      prev?.id === id ? { ...prev, status } : prev
    );
  };

  const handleDelete = (id: number) => {
    setComplaints((prev) =>
      prev.filter((item) => item.id !== id)
    );

    if (selectedComplaint?.id === id) {
      setSelectedComplaint(null);
    }
  };

  const getStatusColor = (status: Complaint["status"]) => {
    switch (status) {
      case "Pending":
        return "warning";
      case "Under Review":
        return "info";
      case "Resolved":
        return "success";
      case "Rejected":
        return "default";
      default:
        return "default";
    }
  };

  const getPriorityColor = (priority: Complaint["priority"]) => {
    switch (priority) {
      case "High":
        return "error";
      case "Medium":
        return "warning";
      case "Low":
        return "success";
      default:
        return "default";
    }
  };

  const stats = [
    {
      title: "Total Complaints",
      value: complaints.length,
      icon: <MessageSquare size={22} />,
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      title: "Pending Complaints",
      value: pendingCount,
      icon: <Clock size={22} />,
      color: "#d97706",
      bg: "#fffbeb",
    },
    {
      title: "Under Review",
      value: reviewCount,
      icon: <AlertTriangle size={22} />,
      color: "#0284c7",
      bg: "#f0f9ff",
    },
    {
      title: "Resolved",
      value: resolvedCount,
      icon: <CheckCircle size={22} />,
      color: "#059669",
      bg: "#ecfdf5",
    },
  ];

  return (
    <Box
      sx={{
        p: { md: 3 },
        bgcolor: "#f8fafc",
        minHeight: "100vh",
        mt: "45px",
       
      }}
    >
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        // justifyContent="space-between"
        // alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        {/* <Box>
          <Typography variant="h4" color="#0f172a">
            Safety & Complaints
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Monitor safety reports and manage user complaints.
          </Typography>
        </Box> */}

        
      </Stack>

      {/* High Priority Alert */}
      {highPriorityCount > 0 && (
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 3,
            border: "1px solid #fecaca",
            bgcolor: "#fff7f7",
            borderRadius: 3,
          }}
        >
          <Stack direction="row" spacing={1.5}>
            <AlertTriangle size={22} color="#dc2626" />

            <Box>
              <Typography color="#991b1b">
                High Priority Reports Require Attention
              </Typography>
              <Typography sx={{ fontSize: 13, color: "#7f1d1d" }}>
                {highPriorityCount} unresolved high-priority complaint(s)
                need investigation.
              </Typography>
            </Box>
          </Stack>
        </Paper>
      )}

      {/* Statistics */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2.5,
          mb: 4,
        }}
      >
        {stats.map((stat) => (
          <Paper
            key={stat.title}
            elevation={0}
            sx={{
              p: 2.5,
              border: "1px solid #e2e8f0",
              borderRadius: 3,
            }}
          >
            <Stack direction="row" >
              <Box>
                <Typography color="text.secondary" sx={{ fontSize: 14 }}>
                  {stat.title}
                </Typography>

                <Typography variant="h4" sx={{ mt: 1 }}>
                  {stat.value}
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: stat.bg,
                  color: stat.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {stat.icon}
              </Box>
            </Stack>
          </Paper>
        ))}
      </Box>

      {/* Emergency Support Card */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          mb: 4,
          border: "1px solid #e2e8f0",
          borderRadius: 3,
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
        //   justifyContent="space-between"
        //   alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={2}
        >
          <Stack direction="row" spacing={2}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: "#fef2f2",
                color: "#dc2626",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Siren size={23} />
            </Box>

            <Box>
              <Typography>
                Emergency Support
              </Typography>
              <Typography color="text.secondary" sx={{ fontSize: 13 }}>
                Emergency contact information for safety incidents.
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="outlined"
            color="error"
            startIcon={<Phone size={17} />}
            sx={{ textTransform: "none", borderRadius: 2 }}
            onClick={() => window.open("tel:112")}
          >
            Emergency: 112
          </Button>
        </Stack>
      </Paper>

      {/* Complaints Table */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #e2e8f0",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            p: 2.5,
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h6">
              All Complaints
            </Typography>
            <Typography color="text.secondary" sx={{ fontSize: 13 }}>
              Review reports submitted by users and drivers.
            </Typography>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <TextField
              size="small"
              placeholder="Search complaints..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              sx={{ minWidth: { sm: 220 } }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Select
              size="small"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(0);
              }}
              sx={{ minWidth: 140 }}
            >
              <MenuItem value="All">All Status</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Under Review">Under Review</MenuItem>
              <MenuItem value="Resolved">Resolved</MenuItem>
              <MenuItem value="Rejected">Rejected</MenuItem>
            </Select>

            <Select
              size="small"
              value={priorityFilter}
              onChange={(e) => {
                setPriorityFilter(e.target.value);
                setPage(0);
              }}
              sx={{ minWidth: 130 }}
            >
              <MenuItem value="All">All Priority</MenuItem>
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="Low">Low</MenuItem>
            </Select>
          </Stack>
        </Box>

        <TableContainer>
          <Table sx={{ minWidth: 1050 }}>
            <TableHead sx={{ bgcolor: "#f8fafc" }}>
              <TableRow>
                {[
                  "Report ID",
                  "Reported By",
                  "Against",
                  "Category",
                  "Location",
                  "Priority",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <TableCell key={heading} sx={{ fontWeight: 700 }}>
                    {heading}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredComplaints
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item) => (
                  <TableRow key={item.id} hover>
                    <TableCell>
                      <Typography
                        sx={{
                          fontSize: 13,
                          color: "#059669",
                          fontWeight: 700,
                        }}
                      >
                        #{item.id}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <Avatar
                          sx={{
                            width: 34,
                            height: 34,
                            bgcolor: "#d1fae5",
                            color: "#047857",
                            fontSize: 13,
                          }}
                        >
                          {item.reporter.charAt(0)}
                        </Avatar>

                        <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                          {item.reporter}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontSize: 13 }}>
                        {item.against}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography sx={{ fontSize: 13 }}>
                        {item.category}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={0.5}>
                        <MapPin size={14} color="#64748b" />
                        <Typography sx={{ fontSize: 12 }}>
                          {item.location}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={item.priority}
                        size="small"
                        color={getPriorityColor(item.priority)}
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={item.status}
                        size="small"
                        color={getStatusColor(item.status)}
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={0.5}>
                        <Tooltip title="View Complaint">
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => setSelectedComplaint(item)}
                          >
                            <Eye size={17} />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete Complaint">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDelete(item.id)}
                          >
                            <Trash2 size={17} />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}

              {filteredComplaints.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
                    <Typography color="text.secondary">
                      No complaints found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filteredComplaints.length}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPageOptions={[5, 10, 25]}
        //   rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
        />
      </Paper>

      {/* Complaint Details Dialog */}
      {selectedComplaint && (
        <Paper
          elevation={8}
          sx={{
            position: "fixed",
            inset: 0,
            zIndex: 1300,
            bgcolor: "rgba(15,23,42,0.45)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 2,
          }}
          onClick={() => setSelectedComplaint(null)}
        >
          <Paper
            elevation={0}
            sx={{
              width: "100%",
              maxWidth: 550,
              p: 3,
              borderRadius: 3,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Stack
              direction="row"
            //   justifyContent="space-between"
            //   alignItems="center"
              sx={{ mb: 3 }}
            >
              <Typography variant="h6">
                Complaint Details
              </Typography>

              <IconButton onClick={() => setSelectedComplaint(null)}>
                <span>✕</span>
              </IconButton>
            </Stack>

            <Stack spacing={2}>
              <Box>
                <Typography color="text.secondary" sx={{ fontSize: 12 }}>
                  Report ID
                </Typography>
                <Typography>
                  #{selectedComplaint.id}
                </Typography>
              </Box>

              <Box>
                <Typography color="text.secondary" sx={{ fontSize: 12 }}>
                  Reported By
                </Typography>
                <Typography >
                  {selectedComplaint.reporter}
                </Typography>
              </Box>

              <Box>
                <Typography color="text.secondary" sx={{ fontSize: 12 }}>
                  Reported Against
                </Typography>
                <Typography>
                  {selectedComplaint.against}
                </Typography>
              </Box>

              <Box>
                <Typography color="text.secondary" sx={{ fontSize: 12 }}>
                  Complaint Description
                </Typography>
                <Typography sx={{ mt: 0.5 }}>
                  {selectedComplaint.description}
                </Typography>
              </Box>

              <Box>
                <Typography color="text.secondary" sx={{ fontSize: 12 }}>
                  Location
                </Typography>
                <Typography>{selectedComplaint.location}</Typography>
              </Box>

              <Box>
                <Typography color="text.secondary" sx={{ fontSize: 12 }}>
                  Priority
                </Typography>
                <Chip
                  label={selectedComplaint.priority}
                  color={getPriorityColor(selectedComplaint.priority)}
                  size="small"
                />
              </Box>

              <Box>
                <Typography color="text.secondary" sx={{ fontSize: 12 }}>
                  Update Complaint Status
                </Typography>

                <Select
                  fullWidth
                  size="small"
                  value={selectedComplaint.status}
                  onChange={(e) =>
                    updateStatus(
                      selectedComplaint.id,
                      e.target.value as Complaint["status"]
                    )
                  }
                  sx={{ mt: 1 }}
                >
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="Under Review">Under Review</MenuItem>
                  <MenuItem value="Resolved">Resolved</MenuItem>
                  <MenuItem value="Rejected">Rejected</MenuItem>
                </Select>
              </Box>
            </Stack>

            <Stack direction="row" sx={{ mt: 3 }}>
              <Button
                variant="contained"
                onClick={() => setSelectedComplaint(null)}
                sx={{
                  bgcolor: "#059669",
                  textTransform: "none",
                  "&:hover": { bgcolor: "#047857" },
                }}
              >
                Close
              </Button>
            </Stack>
          </Paper>
        </Paper>
      )}
    </Box>
  );
};

export default SafetyAndComplaints;
