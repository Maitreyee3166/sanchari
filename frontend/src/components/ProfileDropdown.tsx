
import { useNavigate } from "react-router-dom";

import {
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
  Avatar,
} from "@mui/material";

import { UserRound, Settings, LockKeyhole, LogOut } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import {
  closeProfileMenu,
  logoutUserThunk,
  toggleProfileMenu,
} from "../store/slice/auth.slice";

import Cookies from "js-cookie";
import { toast } from "sonner";


const ProfileDropdown = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isProfileMenuOpen,role } = useAppSelector((state) => state.auth);

  const handleClose = () => {
    dispatch(closeProfileMenu());
  };

  const handleNavigation = (path: string) => {
    handleClose();
    navigate(path);
  };

  const logout = async () => {
    const refreshToken = Cookies.get("refreshToken");
    if (refreshToken) {
      const response = await dispatch(logoutUserThunk(refreshToken)).unwrap();
      console.log("logout response", response);
      if (response?.success) {
        toast.success(response?.message);
      } else {
        toast.error(response?.message);
      }
    }
  };

  return (
    <>
      <Box
        onClick={() => dispatch(toggleProfileMenu())}
        sx={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          p: 1,

          borderRadius: 2,
          "&:hover": {
            bgcolor: "#1e293b",
          },
        }}
      >
        <Avatar sx={{ bgcolor: "#dbeafe", color: "#172554", mr: 2 }}>
          <UserRound size={21} />
        </Avatar>
        {role === "admin" ? (
  <>
    <Box sx={{ display: { sm: "block" } }}>
      <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
        Admin
      </Typography>
      <Typography variant="caption" sx={{ color: "#cbd5e1" }}>
        Administrator
      </Typography>
    </Box>
  </>
) : role === "driver" ? (
  <>
    <Box sx={{ display: { sm: "block" } }}>
      <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
        Driver
      </Typography>
      <Typography variant="caption" sx={{ color: "#cbd5e1" }}>
        Verified Driver
      </Typography>
    </Box>
  </>
) : (
  <>
    <Box sx={{ display: { sm: "block" } }}>
      <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
        User
      </Typography>
      <Typography variant="caption" sx={{ color: "#cbd5e1" }}>
        Passenger
      </Typography>
    </Box>
  </>
)}
      </Box>

      <Menu
        open={isProfileMenuOpen}
        onClose={handleClose}
        anchorReference="anchorPosition"
        anchorPosition={{ top: 65, left: window.innerWidth - 230 }}
        sx={{
          "& .MuiPaper-root": {
            mt: 1,
            minWidth: 210,
            bgcolor: "#0f172a",
            color: "#fff",
            border: "1px solid #334155",
            borderRadius: "12px",
          },
          "& .MuiMenuItem-root": {
            py: 1.3,
            fontSize: 14,
            "&:hover": {
              bgcolor: "#1e293b",
            },
          },
        }}
      >
        <MenuItem onClick={() => handleNavigation("/profile")}>
          <ListItemIcon>
            <UserRound size={18} color="#10b981" />
          </ListItemIcon>
          <ListItemText>My Profile</ListItemText>
        </MenuItem>

        <MenuItem onClick={() => handleNavigation("/settings")}>
          <ListItemIcon>
            <Settings size={18} color="#10b981" />
          </ListItemIcon>
          <ListItemText>Settings</ListItemText>
        </MenuItem>

        <MenuItem onClick={() => handleNavigation("/change-password")}>
          <ListItemIcon>
            <LockKeyhole size={18} color="#10b981" />
          </ListItemIcon>
          <ListItemText>Change Password</ListItemText>
        </MenuItem>

        <Divider sx={{ borderColor: "#334155" }} />

        <MenuItem onClick={logout} sx={{ color: "#f87171" }}>
          <ListItemIcon>
            <LogOut size={18} color="#f87171" />
          </ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
      </Menu>
    </>
  );
};

export default ProfileDropdown;
