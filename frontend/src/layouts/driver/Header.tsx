import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import Badge from "@mui/material/Badge";
import IconButton from "@mui/material/IconButton";
import { Bell } from "lucide-react";
import ProfileDropdown from "../../components/ProfileDropdown";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { toggleNotificationDropdown } from "../../store/slice/notification.slice";
import NotificationDropdown from "../../components/NotificationDropdown";

const Header = () => {
  const dispatch = useAppDispatch();

  const { unreadCount, isDropdownOpen } = useAppSelector(
    (state) => state.notification,
  );

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: "#0b1220",
        color: "#fff",
        left: "260px",
        width: "calc(100% - 260px)",
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar
        sx={{
          minHeight: "60px",
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        {/* Page Title */}
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Dashboard
          </Typography>
        </Box>

        {/* Notifications and Profile */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            onClick={() => dispatch(toggleNotificationDropdown())}
            sx={{ color: "#fff" }}
          >
            <Badge badgeContent={unreadCount} color="error">
              <Bell size={21} />
            </Badge>
          </IconButton>

          {isDropdownOpen && <NotificationDropdown />}

          <ProfileDropdown />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
