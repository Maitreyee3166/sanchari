
import { useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  AlertTriangle,
  Ambulance,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  FileText,
  Flame,
  HeartPulse,
  LifeBuoy,
  MapPin,
  Phone,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Siren,
  UserRound,
} from "lucide-react";

interface SafetyReport {
  id: string;
  issue: string;
  date: string;
  location: string;
  status: "Under Review" | "Resolved" | "Pending";
}

const initialReports: SafetyReport[] = [
  {
    id: "SAFE-1024",
    issue: "Passenger misbehaviour",
    date: "18 Nov 2026",
    location: "Salt Lake, Kolkata",
    status: "Resolved",
  },
  {
    id: "SAFE-1021",
    issue: "Unsafe pickup location",
    date: "14 Nov 2026",
    location: "Howrah, Kolkata",
    status: "Under Review",
  },
  {
    id: "SAFE-1018",
    issue: "Harassment concern",
    date: "10 Nov 2026",
    location: "Park Street, Kolkata",
    status: "Pending",
  },
];

const SafetyCenter = () => {
  const [reports, setReports] = useState(initialReports);
  const [openReport, setOpenReport] = useState(false);
  const [reportData, setReportData] = useState({
    issue: "",
    location: "",
    description: "",
  });
  const [sosOpen, setSosOpen] = useState(false);

  const handleReportSubmit = () => {
    if (!reportData.issue || !reportData.description.trim()) return;

    const newReport: SafetyReport = {
      id: `SAFE-${Math.floor(1000 + Math.random() * 9000)}`,
      issue: reportData.issue,
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      location: reportData.location || "Not provided",
      status: "Pending",
    };

    setReports((prev) => [newReport, ...prev]);
    setReportData({ issue: "", location: "", description: "" });
    setOpenReport(false);
  };

  const safetyGuidelines = [
    {
      icon: <ShieldCheck size={21} />,
      title: "Verify Every Passenger",
      description: "Confirm passenger details and ride information before starting.",
    },
    {
      icon: <MapPin size={21} />,
      title: "Follow the Shared Route",
      description: "Stay on the agreed route and inform passengers about unexpected changes.",
    },
    {
      icon: <Phone size={21} />,
      title: "Keep Your Phone Accessible",
      description: "Keep your phone charged and avoid using it while driving.",
    },
    {
      icon: <HeartPulse size={21} />,
      title: "Drive Responsibly",
      description: "Follow traffic rules, wear your helmet or seat belt, and avoid speeding.",
    },
  ];

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, bgcolor: "#f8fafc", minHeight: "100vh", mt: "45px" }}>
      {/* Header */}
      {/* <Box sx={{ mb: 3 }}>
        <Typography sx={{ fontSize: { xs: 24, md: 28 }, fontWeight: 800, color: "#0f172a" }}>
          Safety Center
        </Typography>
        <Typography sx={{ color: "#64748b", fontSize: 14, mt: 0.5 }}>
          Your safety matters. Get help, report incidents and stay protected.
        </Typography>
      </Box> */}

      {/* Safety Alert */}
      <Alert
        severity="success"
        icon={<ShieldCheck size={21} />}
        sx={{
          borderRadius: 2.5,
          mb: 3,
          bgcolor: "#ecfdf5",
          color: "#065f46",
          "& .MuiAlert-icon": { color: "#059669" },
        }}
      >
        Your safety tools are available here whenever you need assistance.
      </Alert>

      {/* SOS Section */}
      <Card
        sx={{
          p: { xs: 2.5, md: 3.5 },
          mb: 3,
          borderRadius: 3,
          color: "#fff",
          background: "linear-gradient(120deg, #7f1d1d, #dc2626, #ef4444)",
          boxShadow: "0 8px 25px #dc262626",
        }}
      >
        <Grid container spacing={2} sx={{alignItems: "center"}}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack direction="row" sx={{alignItems: "center"}} spacing={1}>
              <Siren size={25} />
              <Typography sx={{ fontSize: 19, fontWeight: 800 }}>
                Emergency SOS
              </Typography>
            </Stack>
            <Typography sx={{ mt: 1, fontSize: 13, color: "#fee2e2", lineHeight: 1.8 }}>
              If you are in danger or facing an emergency, seek immediate help.
              Contact emergency services and share your location with someone you trust.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<AlertTriangle size={19} />}
              onClick={() => setSosOpen(true)}
              sx={{
                bgcolor: "#fff",
                color: "#dc2626",
                fontWeight: 800,
                py: 1.5,
                borderRadius: 2,
                "&:hover": { bgcolor: "#fee2e2" },
              }}
            >
              Emergency Help
            </Button>
            <Typography sx={{ fontSize: 11, textAlign: "center", mt: 1, color: "#fee2e2" }}>
              Confirm before opening emergency actions
            </Typography>
          </Grid>
        </Grid>
      </Card>

      {/* Emergency Contacts */}
      <Typography sx={{ fontSize: 18, fontWeight: 750, color: "#0f172a", mb: 2 }}>
        Emergency Contacts
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          {
            title: "Police",
            number: "112",
            description: "Police and emergency assistance",
            icon: <ShieldAlert size={22} />,
            color: "#2563eb",
            bg: "#dbeafe",
          },
          {
            title: "Ambulance",
            number: "112",
            description: "Medical emergency assistance",
            icon: <Ambulance size={22} />,
            color: "#dc2626",
            bg: "#fee2e2",
          },
          {
            title: "Fire Service",
            number: "112",
            description: "Fire and rescue emergency",
            icon: <Flame size={22} />,
            color: "#ea580c",
            bg: "#ffedd5",
          },
        ].map((contact) => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={contact.title}>
            <Card sx={{ p: 2.5, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a" }}>
              <Stack direction="row" sx={{ alignItems: "center" }} spacing={1.5}>
                <Box sx={{ p: 1.3, bgcolor: contact.bg, color: contact.color, borderRadius: 2, display: "flex" }}>
                  {contact.icon}
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontWeight: 750, color: "#0f172a" }}>
                    {contact.title}
                  </Typography>
                  <Typography sx={{ color: "#64748b", fontSize: 12 }}>
                    {contact.description}
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mt: 2 }}>
                <Typography sx={{ fontWeight: 800, fontSize: 22, color: "#0f172a" }}>
                  {contact.number}
                </Typography>
                <Button
                  component="a"
                  href={`tel:${contact.number}`}
                  size="small"
                  startIcon={<Phone size={15} />}
                  sx={{ color: "#059669", textTransform: "none", fontWeight: 700 }}
                >
                  Call Now
                </Button>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Report Safety Issue */}
      <Card sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 3, mb: 3, boxShadow: "0 2px 12px #0f17200a" }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{ justifyContent: "space-between", alignItems: "center"}}
          spacing={2}
        >
          <Stack direction="row" spacing={1.5} sx={{alignItems: "center"}}>
            <Box sx={{ p: 1.3, bgcolor: "#fef3c7", color: "#d97706", borderRadius: 2, display: "flex" }}>
              <FileText size={22} />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 750, color: "#0f172a" }}>
                Report a Safety Issue
              </Typography>
              <Typography sx={{ fontSize: 12, color: "#64748b", mt: 0.3 }}>
                Report harassment, unsafe behaviour or other ride-related concerns.
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="contained"
            startIcon={<Plus size={18} />}
            onClick={() => setOpenReport(true)}
            sx={{
              bgcolor: "#059669",
              "&:hover": { bgcolor: "#047857" },
              textTransform: "none",
              borderRadius: 2,
              whiteSpace: "nowrap",
            }}
          >
            Submit Report
          </Button>
        </Stack>
      </Card>

      {/* Guidelines */}
      <Card sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 3, mb: 3, boxShadow: "0 2px 12px #0f17200a" }}>
        <Typography sx={{ fontSize: 18, fontWeight: 750, color: "#0f172a", mb: 2.5 }}>
          Driver Safety Guidelines
        </Typography>

        <Grid container spacing={2}>
          {safetyGuidelines.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6 }} key={item.title}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
                <Box sx={{ p: 1.2, bgcolor: "#d1fae5", color: "#059669", borderRadius: 2, display: "flex" }}>
                  {item.icon}
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: 14, color: "#334155" }}>
                    {index + 1}. {item.title}
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: "#64748b", lineHeight: 1.7, mt: 0.5 }}>
                    {item.description}
                  </Typography>
                </Box>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Card>

      {/* Safety Reports */}
      <Card sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a" }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Box>
            <Typography sx={{ fontSize: 18, fontWeight: 750, color: "#0f172a" }}>
              Recent Safety Reports
            </Typography>
            <Typography sx={{ fontSize: 12, color: "#64748b", mt: 0.3 }}>
              Track the status of your submitted reports.
            </Typography>
          </Box>
          <Chip label={`${reports.length} Reports`} size="small" sx={{ bgcolor: "#d1fae5", color: "#047857" }} />
        </Stack>

        <Divider sx={{ mb: 1 }} />

        {reports.length > 0 ? (
          reports.map((report) => (
            <Box key={report.id}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
               
                 sx={{ justifyContent: "space-between", alignItems: "center", py: 2  }}
                spacing={1.5}
            
              >
                <Stack direction="row" spacing={1.5} sx={{alignItems: "center"}}>
                  <Avatar sx={{ bgcolor: "#fee2e2", color: "#dc2626" }}>
                    <ShieldAlert size={19} />
                  </Avatar>
                  <Box>
                    <Typography sx={{ fontWeight: 700, color: "#334155", fontSize: 14 }}>
                      {report.issue}
                    </Typography>
                    <Typography sx={{ fontSize: 11, color: "#94a3b8", mt: 0.4 }}>
                      {report.id} · {report.date}
                    </Typography>
                    <Stack direction="row" spacing={0.5}
                     sx={{alignItems: "center", mt: 0.5 }}>
                      <MapPin size={12} color="#94a3b8" />
                      <Typography sx={{ fontSize: 11, color: "#64748b" }}>
                        {report.location}
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>

                <Chip
                  label={report.status}
                  size="small"
                  color={
                    report.status === "Resolved"
                      ? "success"
                      : report.status === "Under Review"
                        ? "info"
                        : "warning"
                  }
                  variant="outlined"
                />
              </Stack>
              <Divider />
            </Box>
          ))
        ) : (
          <Typography sx={{ textAlign: "center", py: 4, color: "#94a3b8", fontSize: 13 }}>
            No safety reports yet.
          </Typography>
        )}
      </Card>

      {/* Emergency Confirmation Dialog */}
      <Dialog open={sosOpen} onClose={() => setSosOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800, color: "#b91c1c" }}>
          Emergency Assistance
        </DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            If you are in immediate danger, contact emergency services now.
          </Alert>
          <Typography sx={{ fontSize: 14, color: "#475569", lineHeight: 1.7 }}>
            This demo does not send an SOS alert or share your live location with Sanchari.
            You can call India's emergency number 112 directly.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setSosOpen(false)} sx={{ textTransform: "none", color: "#64748b" }}>
            Cancel
          </Button>
          <Button
            component="a"
            href="tel:112"
            variant="contained"
            startIcon={<Phone size={16} />}
            sx={{ bgcolor: "#dc2626", "&:hover": { bgcolor: "#b91c1c" }, textTransform: "none" }}
          >
            Call 112
          </Button>
        </DialogActions>
      </Dialog>

      {/* Report Dialog */}
      <Dialog open={openReport} onClose={() => setOpenReport(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Submit Safety Report</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              select
              label="Issue Category"
              fullWidth
              value={reportData.issue}
              onChange={(e) => setReportData({ ...reportData, issue: e.target.value })}
            >
              <MenuItem value="Passenger Misbehaviour">Passenger Misbehaviour</MenuItem>
              <MenuItem value="Harassment">Harassment</MenuItem>
              <MenuItem value="Unsafe Pickup Location">Unsafe Pickup Location</MenuItem>
              <MenuItem value="Accident">Accident</MenuItem>
              <MenuItem value="Vehicle Issue">Vehicle Issue</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>

            <TextField
              label="Incident Location"
              fullWidth
              placeholder="Enter location"
              value={reportData.location}
              onChange={(e) => setReportData({ ...reportData, location: e.target.value })}
            />

            <TextField
              label="Describe the Incident"
              fullWidth
              multiline
              rows={4}
              placeholder="Explain what happened..."
              value={reportData.description}
              onChange={(e) => setReportData({ ...reportData, description: e.target.value })}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenReport(false)} sx={{ textTransform: "none" }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={!reportData.issue || !reportData.description.trim()}
            onClick={handleReportSubmit}
            sx={{ bgcolor: "#059669", "&:hover": { bgcolor: "#047857" }, textTransform: "none" }}
          >
            Submit Report
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SafetyCenter;
