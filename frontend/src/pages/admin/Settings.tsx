
import { useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  Switch,
  Tab,
  Tabs,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
} from "@mui/material";

import {
  User,
  Bell,
  ShieldCheck,
  Settings as SettingsIcon,
  Lock,
  Eye,
  EyeOff,
  Save,
  Camera,
} from "lucide-react";

interface TabPanelProps {
  children?: React.ReactNode;
  value: number;
  index: number;
}

const TabPanel = ({ children, value, index }: TabPanelProps) => (
  <div hidden={value !== index}>
    {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
  </div>
);

const Settings = () => {
  const [activeTab, setActiveTab] = useState(0);

  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@sanchari.com",
    phone: "+91 9876543210",
    role: "Super Admin",
  });

  const [general, setGeneral] = useState({
    platformName: "Sanchari",
    supportEmail: "support@sanchari.com",
    timezone: "Asia/Kolkata",
    currency: "INR",
  });

  const [notifications, setNotifications] = useState({
    newUser: true,
    newDriver: true,
    newRide: true,
    cancellations: true,
    weeklyReport: false,
    emailNotifications: true,
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactor: false,
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleProfileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleGeneralChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setGeneral({ ...general, [e.target.name]: e.target.value });
  };

  const handleNotificationChange = (
    name: keyof typeof notifications
  ) => {
    setNotifications((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const handleSecurityChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSecurity({ ...security, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (
      activeTab === 3 &&
      security.newPassword !== security.confirmPassword
    ) {
      alert("New password and confirm password do not match.");
      return;
    }

    alert("Settings saved successfully!");
  };

  const tabs = [
    { label: "Profile", icon: <User size={18} /> },
    { label: "General", icon: <SettingsIcon size={18} /> },
    { label: "Notifications", icon: <Bell size={18} /> },
    { label: "Security", icon: <ShieldCheck size={18} /> },
  ];

  const sectionTitle = (title: string, description: string) => (
    <Box>
      <Typography variant="h6">
        {title}
      </Typography>
      <Typography color="text.secondary">
        {description}
      </Typography>
    </Box>
  );

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
    },
  };

  return (
    <Box sx={{ p: { md: 3 }, bgcolor: "#f8fafc", minHeight: "100vh", mt: "45px" }}>
      {/* Header */}
      {/* <Box>
        <Typography variant="h4" color="#0f172a">
          Settings
        </Typography>
        <Typography color="text.secondary">
          Manage your account and platform preferences.
        </Typography>
      </Box> */}

      <Paper
        elevation={0}
        sx={{
          border: "1px solid #e2e8f0",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: "divider", px: 2 }}>
          <Tabs
            value={activeTab}
            onChange={(_, value) => setActiveTab(value)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              "& .MuiTab-root": {
                textTransform: "none",
                fontWeight: 600,
                minHeight: 65,
              },
              "& .Mui-selected": {
                color: "#059669 !important",
              },
              "& .MuiTabs-indicator": {
                bgcolor: "#059669",
              },
            }}
          >
            {tabs.map((tab) => (
              <Tab
                key={tab.label}
                icon={tab.icon}
                iconPosition="start"
                label={tab.label}
              />
            ))}
          </Tabs>
        </Box>

        <Box sx={{ p: { xs: 2, md: 3 } }}>
          {/* Profile Settings */}
          <TabPanel value={activeTab} index={0}>
            {sectionTitle(
              "Profile Information",
              "Update your personal account information."
            )}

            <Stack
              direction={{ xs: "column", sm: "row" }}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              
            >
              <Box sx={{position: "relative"}}>
                <Avatar
                  sx={{
                    width: 90,
                    height: 90,
                    bgcolor: "#d1fae5",
                    color: "#047857",
                    fontSize: 32,
                  }}
                >
                  A
                </Avatar>

                <IconButton
                  size="small"
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    bgcolor: "#059669",
                    color: "white",
                    "&:hover": { bgcolor: "#047857" },
                  }}
                >
                  <Camera size={16} />
                </IconButton>
              </Box>

              <Box>
                <Typography>
                  Admin Profile
                </Typography>
                <Typography color="text.secondary" >
                  Upload or change your profile picture.
                </Typography>
              </Box>
            </Stack>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(2, 1fr)",
                },
                gap: 3,
              }}
            >
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
                sx={inputStyle}
              />

              <TextField
                fullWidth
                label="Email Address"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
                sx={inputStyle}
              />

              <TextField
                fullWidth
                label="Phone Number"
                name="phone"
                value={profile.phone}
                onChange={handleProfileChange}
                sx={inputStyle}
              />

              <TextField
                fullWidth
                label="Role"
                value={profile.role}
                disabled
                sx={inputStyle}
              />
            </Box>
          </TabPanel>

          {/* General Settings */}
          <TabPanel value={activeTab} index={1}>
            {sectionTitle(
              "General Settings",
              "Configure your Sanchari platform preferences."
            )}

            <Stack spacing={3}>
              <TextField
                fullWidth
                label="Platform Name"
                name="platformName"
                value={general.platformName}
                onChange={handleGeneralChange}
                sx={inputStyle}
              />

              <TextField
                fullWidth
                label="Support Email"
                name="supportEmail"
                value={general.supportEmail}
                onChange={handleGeneralChange}
                sx={inputStyle}
              />

              <TextField
                fullWidth
                label="Timezone"
                name="timezone"
                value={general.timezone}
                onChange={handleGeneralChange}
                sx={inputStyle}
              />

              <TextField
                fullWidth
                label="Currency"
                name="currency"
                value={general.currency}
                onChange={handleGeneralChange}
                sx={inputStyle}
              />
            </Stack>
          </TabPanel>

          {/* Notification Settings */}
          <TabPanel value={activeTab} index={2}>
            {sectionTitle(
              "Notification Preferences",
              "Choose which platform activities you want to receive updates about."
            )}

            <Stack spacing={2.5}>
              {[
                {
                  key: "newUser" as const,
                  title: "New User Registration",
                  description: "Get notified when a new user registers.",
                },
                {
                  key: "newDriver" as const,
                  title: "New Driver Registration",
                  description: "Get notified when a driver joins Sanchari.",
                },
                {
                  key: "newRide" as const,
                  title: "New Ride Activity",
                  description: "Receive updates about new ride requests.",
                },
                {
                  key: "cancellations" as const,
                  title: "Ride Cancellations",
                  description: "Get notified about cancelled rides.",
                },
                {
                  key: "weeklyReport" as const,
                  title: "Weekly Reports",
                  description: "Receive weekly platform activity summaries.",
                },
                {
                  key: "emailNotifications" as const,
                  title: "Email Notifications",
                  description: "Receive platform notifications through email.",
                },
              ].map((item) => (
                <Stack
                  key={item.key}
                  direction="row"
                  sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
                  
                >
                  <Box>
                    <Typography>
                      {item.title}
                    </Typography>
                    <Typography  color="text.secondary">
                      {item.description}
                    </Typography>
                  </Box>

                  <Switch
                    checked={notifications[item.key]}
                    onChange={() => handleNotificationChange(item.key)}
                    color="success"
                  />
                </Stack>
              ))}
            </Stack>
          </TabPanel>

          {/* Security Settings */}
          <TabPanel value={activeTab} index={3}>
            {sectionTitle(
              "Security Settings",
              "Protect your admin account and manage password preferences."
            )}

            <Stack spacing={3}>
              <TextField
                fullWidth
                type={showPassword ? "text" : "password"}
                label="Current Password"
                name="currentPassword"
                value={security.currentPassword}
                onChange={handleSecurityChange}
                sx={inputStyle}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock size={17} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <TextField
                fullWidth
                type="password"
                label="New Password"
                name="newPassword"
                value={security.newPassword}
                onChange={handleSecurityChange}
                sx={inputStyle}
              />

              <TextField
                fullWidth
                type="password"
                label="Confirm New Password"
                name="confirmPassword"
                value={security.confirmPassword}
                onChange={handleSecurityChange}
                sx={inputStyle}
              />

              <Divider />

              <Stack
                direction="row"
                sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              >
                <Box>
                  <Typography >
                    Two-Factor Authentication
                  </Typography>
                  <Typography color="text.secondary">
                    Add an extra layer of security to your account.
                  </Typography>
                </Box>

                <Switch
                  checked={security.twoFactor}
                  onChange={(e) =>
                    setSecurity({
                      ...security,
                      twoFactor: e.target.checked,
                    })
                  }
                  color="success"
                />
              </Stack>
            </Stack>
          </TabPanel>

          {/* Save Button */}
          <Divider sx={{ my: 3 }} />

          <Stack direction="row" sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
            <Button
              variant="contained"
              startIcon={<Save size={18} />}
              onClick={handleSave}
              sx={{
                bgcolor: "#059669",
                textTransform: "none",
                px: 3,
                py: 1.2,
                borderRadius: 2,
                "&:hover": { bgcolor: "#047857" },
              }}
            >
              Save Changes
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Settings;
