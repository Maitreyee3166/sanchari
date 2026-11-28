
import { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  BadgeCheck,
  Camera,
  CarFront,
  CheckCircle2,
  Edit,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  User,
  Wallet,
} from "lucide-react";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91 98765 43210",
    address: "Salt Lake, Kolkata, West Bengal",
    license: "WB0120200012345",
    vehicle: "Honda Activa 6G",
    vehicleNumber: "WB 02 AB 1234",
    vehicleColor: "Black",
    vehicleYear: "2023",
    emergencyName: "Amit Sharma",
    emergencyPhone: "+91 98765 12345",
  });

  const handleChange = (field: keyof typeof profile, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const InfoField = ({
    label,
    value,
    field,
  }: {
    label: string;
    value: string;
    field: keyof typeof profile;
  }) => (
    <Box>
      <Typography sx={{ fontSize: 12, color: "#64748b", mb: 0.8, }}>
        {label}
      </Typography>
      <TextField
        fullWidth
        size="small"
        value={value}
        disabled={!isEditing}
        onChange={(e) => handleChange(field, e.target.value)}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            bgcolor: isEditing ? "#fff" : "#f8fafc",
          },
          "& .MuiInputBase-input.Mui-disabled": {
            WebkitTextFillColor: "#334155",
          },
        }}
      />
    </Box>
  );

  const SectionTitle = ({
    icon,
    title,
    subtitle,
  }: {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
  }) => (
    <Stack direction="row" sx={{alignItems: "center", mb: 3 }} spacing={1.5}>
      <Box
        sx={{
          p: 1,
          borderRadius: 2,
          bgcolor: "#d1fae5",
          color: "#047857",
          display: "flex",
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 750, color: "#0f172a" }}>
          {title}
        </Typography>
        <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
          {subtitle}
        </Typography>
      </Box>
    </Stack>
  );

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, bgcolor: "#f8fafc", minHeight: "100vh", mt: "40px" }}>
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        
        sx={{justifyContent: "space-between", alignItems: "center", mb: 3 }}
        spacing={2}
        
      >
        {/* <Box>
          <Typography sx={{ fontSize: { xs: 24, md: 28 }, fontWeight: 800, color: "#0f172a" }}>
            My Profile
          </Typography>
          <Typography sx={{ color: "#64748b", fontSize: 14, mt: 0.5 }}>
            Manage your personal information and driver account.
          </Typography>
        </Box> */}

        {isEditing ? (
          <Stack direction="row" spacing={1}>
            <Button
              variant="outlined"
              onClick={() => setIsEditing(false)}
              sx={{ borderRadius: 2, textTransform: "none" }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSave}
              sx={{
                bgcolor: "#059669",
                "&:hover": { bgcolor: "#047857" },
                borderRadius: 2,
                textTransform: "none",
              }}
            >
              Save Changes
            </Button>
          </Stack>
        ) : (
          <Button
            variant="contained"
            startIcon={<Edit size={17} />}
            onClick={() => setIsEditing(true)}
            sx={{
              bgcolor: "#059669",
              "&:hover": { bgcolor: "#047857" },
              borderRadius: 2,
              textTransform: "none",
              px: 2.5,
            }}
          >
            Edit Profile
          </Button>
        )}
      </Stack>

      {/* Profile Banner */}
      <Card
        sx={{
          p: { xs: 2.5, md: 3 },
          mb: 3,
          borderRadius: 3,
          color: "#fff",
          background: "linear-gradient(115deg, #064e3b, #059669, #10b981)",
          boxShadow: "none",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{alignItems: "center"}}
          spacing={2.5}
        >
          <Box sx={{ position: "relative" }}>
            <Avatar
              sx={{
                width: 95,
                height: 95,
                bgcolor: "#d1fae5",
                color: "#047857",
                fontSize: 30,
                fontWeight: 800,
                border: "4px solid #ffffff80",
              }}
            >
              RS
            </Avatar>
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                right: 0,
                bgcolor: "#fff",
                color: "#059669",
                p: 0.7,
                borderRadius: "50%",
                display: "flex",
              }}
            >
              <Camera size={15} />
            </Box>
          </Box>

          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontSize: 23, fontWeight: 800 }}>
              {profile.name}
            </Typography>
            <Typography sx={{ fontSize: 13, opacity: 0.85, mt: 0.3 }}>
              Driver ID: DR-1001
            </Typography>

            <Stack direction="row" sx={{ mt: 1.5 }}>
              <Chip
                icon={<BadgeCheck size={15} />}
                label="Verified Driver"
                size="small"
                sx={{
                  bgcolor: "#ffffff25",
                  color: "#fff",
                  "& .MuiChip-icon": { color: "#fff" },
                }}
              />
              <Chip
                label="Active Account"
                size="small"
                sx={{ bgcolor: "#ffffff25", color: "#fff" }}
              />
            </Stack>
          </Box>

          <Box sx={{ minWidth: 120 }}>
            <Stack direction="row" sx={{alignItems: "center"}} spacing={0.7}>
              <Star size={20} fill="#facc15" color="#facc15" />
              <Typography sx={{ fontSize: 26, fontWeight: 800 }}>
                4.8
              </Typography>
            </Stack>
            <Typography sx={{ fontSize: 12, opacity: 0.85 }}>
              Driver Rating
            </Typography>
          </Box>
        </Stack>
      </Card>

      {/* Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Total Rides", value: "128", icon: <CarFront size={21} />, color: "#2563eb", bg: "#dbeafe" },
          { label: "Completed Rides", value: "124", icon: <CheckCircle2 size={21} />, color: "#059669", bg: "#d1fae5" },
          { label: "Total Earnings", value: "₹18,450", icon: <Wallet size={21} />, color: "#7c3aed", bg: "#ede9fe" },
          { label: "Member Since", value: "Jan 2026", icon: <User size={21} />, color: "#d97706", bg: "#fef3c7" },
        ].map((item) => (
          <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={item.label}>
            <Card sx={{ p: 2.2, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a" }}>
              <Stack direction="row" sx={{alignItems: "center"}} spacing={1.5}>
                <Box sx={{ p: 1.2, bgcolor: item.bg, color: item.color, borderRadius: 2, display: "flex" }}>
                  {item.icon}
                </Box>
                <Box>
                  <Typography sx={{ color: "#64748b", fontSize: 12 }}>
                    {item.label}
                  </Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: 19, color: "#0f172a" }}>
                    {item.value}
                  </Typography>
                </Box>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Personal Information */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a", mb: 3 }}>
            <SectionTitle
              icon={<User size={20} />}
              title="Personal Information"
              subtitle="Your basic account details"
            />

            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <InfoField label="Full Name" value={profile.name} field="name" />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <InfoField label="Email Address" value={profile.email} field="email" />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <InfoField label="Phone Number" value={profile.phone} field="phone" />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <InfoField label="Address" value={profile.address} field="address" />
              </Grid>
            </Grid>
          </Card>

          {/* Vehicle Details */}
          <Card sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a", mb: 3 }}>
            <SectionTitle
              icon={<CarFront size={20} />}
              title="Vehicle Information"
              subtitle="Vehicle registered with Sanchari"
            />

            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <InfoField label="Vehicle Name" value={profile.vehicle} field="vehicle" />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <InfoField label="Registration Number" value={profile.vehicleNumber} field="vehicleNumber" />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <InfoField label="Vehicle Color" value={profile.vehicleColor} field="vehicleColor" />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <InfoField label="Manufacturing Year" value={profile.vehicleYear} field="vehicleYear" />
              </Grid>
            </Grid>
          </Card>

          {/* Emergency Contact */}
          <Card sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a" }}>
            <SectionTitle
              icon={<ShieldCheck size={20} />}
              title="Emergency Contact"
              subtitle="Person to contact in case of an emergency"
            />

            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <InfoField label="Contact Person" value={profile.emergencyName} field="emergencyName" />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <InfoField label="Emergency Phone" value={profile.emergencyPhone} field="emergencyPhone" />
              </Grid>
            </Grid>
          </Card>
        </Grid>

        {/* Right Column */}
        <Grid size={{ xs: 12, lg: 4 }}>
          {/* Verification */}
          <Card sx={{ p: 2.5, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a", mb: 3 }}>
            <SectionTitle
              icon={<BadgeCheck size={20} />}
              title="Verification Status"
              subtitle="Your submitted documents"
            />

            {[
              { name: "Driving License", number: profile.license, status: "Verified" },
              { name: "Vehicle Registration", number: profile.vehicleNumber, status: "Verified" },
              { name: "Identity Proof", number: "XXXX XXXX 4521", status: "Verified" },
            ].map((doc) => (
              <Box key={doc.name} sx={{ mb: 2 }}>
                <Stack direction="row" sx={{justifyContent: "space-between", alignItems: "center" }}>
                  <Stack direction="row" spacing={1}  sx={{alignItems: "center" }}>
                    <FileText size={18} color="#64748b" />
                    <Box>
                      <Typography sx={{ fontSize: 13, fontWeight: 650, color: "#334155" }}>
                        {doc.name}
                      </Typography>
                      <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
                        {doc.number}
                      </Typography>
                    </Box>
                  </Stack>
                  <CheckCircle2 size={18} color="#059669" />
                </Stack>
                <Chip
                  label={doc.status}
                  size="small"
                  sx={{ mt: 1, bgcolor: "#d1fae5", color: "#047857", fontSize: 11 }}
                />
                <Divider sx={{ mt: 1.5 }} />
              </Box>
            ))}
          </Card>

          {/* Contact Information */}
          <Card sx={{ p: 2.5, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a", mb: 3 }}>
            <Typography sx={{ fontWeight: 750, color: "#0f172a", mb: 2 }}>
              Contact Details
            </Typography>

            <Stack spacing={2}>
              <Stack direction="row" spacing={1.5}  sx={{alignItems: "center" }}>
                <Mail size={18} color="#059669" />
                <Box>
                  <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>Email</Typography>
                  <Typography sx={{ fontSize: 13, color: "#334155", overflowWrap: "anywhere" }}>
                    {profile.email}
                  </Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={1.5} sx={{alignItems: "center" }}>
                <Phone size={18} color="#059669" />
                <Box>
                  <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>Phone</Typography>
                  <Typography sx={{ fontSize: 13, color: "#334155" }}>
                    {profile.phone}
                  </Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={1.5} sx={{justifyContent: "space-between", alignItems: "center" }}>
                <MapPin size={18} color="#059669" />
                <Box>
                  <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>Location</Typography>
                  <Typography sx={{ fontSize: 13, color: "#334155" }}>
                    {profile.address}
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Card>

          {/* Account Info */}
          <Card sx={{ p: 2.5, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a" }}>
            <Typography sx={{ fontWeight: 750, color: "#0f172a", mb: 2 }}>
              Account Information
            </Typography>
            <Stack spacing={1.5}>
              <Stack direction="row" sx={{justifyContent: "space-between"}}>
                <Typography sx={{ fontSize: 13, color: "#64748b" }}>Account Type</Typography>
                <Typography sx={{ fontSize: 13, fontWeight: 650 }}>Driver</Typography>
              </Stack>
              <Stack direction="row" sx={{justifyContent: "space-between"}}>
                <Typography sx={{ fontSize: 13, color: "#64748b" }}>Driver ID</Typography>
                <Typography sx={{ fontSize: 13, fontWeight: 650 }}>DR-1001</Typography>
              </Stack>
              <Stack direction="row" sx={{justifyContent: "space-between"}}>
                <Typography sx={{ fontSize: 13, color: "#64748b" }}>Account Status</Typography>
                <Chip label="Active" size="small" color="success" />
              </Stack>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;
