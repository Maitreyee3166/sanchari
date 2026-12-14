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

import { UserRound, Settings, LockKeyhole, LogOut, Wallet } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../hooks/useRedux";

import {
  closeProfileMenu,
  logoutUserThunk,
  toggleProfileMenu,
} from "../store/slice/auth.slice";

import Cookies from "js-cookie";
import { toast } from "sonner";
import { useEffect } from "react";
import { getMyWalletThunk } from "../store/slice/scratchCard.slice";

const ProfileDropdown = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isProfileMenuOpen, role } = useAppSelector((state) => state.auth);

  // Wallet balance 
  const { scratchCard } = useAppSelector((state) => state);

  useEffect(() => {
    if (role === "user") {
      dispatch(getMyWalletThunk());
    }
  }, [dispatch, role]);

  const handleClose = () => {
    dispatch(closeProfileMenu());
  };

  const handleNavigation = (path: string) => {
    handleClose();
    navigate(path);
  };

  const logout = async () => {
    try {
      const refreshToken = Cookies.get("refreshToken");

      if (refreshToken) {
        const response = await dispatch(logoutUserThunk(refreshToken)).unwrap();

        if (response?.success) {
          toast.success(response.message);
        } else {
          toast.error(response?.message || "Logout failed");
        }
      }
    } catch (error: any) {
      toast.error(error?.message || "Unable to logout");
    } finally {
      handleClose();
    }
  };

  return (
    <>
      {/* Profile Header */}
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
        <Avatar
          sx={{
            bgcolor: "#dbeafe",
            color: "#172554",
            mr: 2,
          }}
        >
          <UserRound size={21} />
        </Avatar>

        {role === "admin" ? (
          <Box>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              Admin
            </Typography>
            <Typography variant="caption" sx={{ color: "#cbd5e1" }}>
              Administrator
            </Typography>
          </Box>
        ) : role === "driver" ? (
          <Box>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              Driver
            </Typography>
            <Typography variant="caption" sx={{ color: "#cbd5e1" }}>
              Verified Driver
            </Typography>
          </Box>
        ) : (
          <Box>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>User</Typography>
            <Typography variant="caption" sx={{ color: "#cbd5e1" }}>
              Passenger
            </Typography>
          </Box>
        )}
      </Box>

      {/* Profile Dropdown */}
      <Menu
        open={isProfileMenuOpen}
        onClose={handleClose}
        anchorReference="anchorPosition"
        anchorPosition={{
          top: 65,
          left: window.innerWidth - 230,
        }}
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
        {/* My Profile */}
        <MenuItem onClick={() => handleNavigation("/profile")}>
          <ListItemIcon>
            <UserRound size={18} color="#10b981" />
          </ListItemIcon>
          <ListItemText primary="My Profile" />
        </MenuItem>

        {/* My Wallet - Passenger Only */}
        {role === "user" && (
          <MenuItem onClick={() => handleNavigation("/wallet")} sx={{display: "flex"}}>
            <ListItemIcon>
              <Wallet size={18} color="#10b981" />
            </ListItemIcon>

            <ListItemText
              primary="My Wallet"
              secondary={`${scratchCard.wallet.coins} Coins`}
              slotProps={{
                secondary: {
                  sx: {
                    color: "#FACC15",
                    fontSize: 13,
                  },
                },
              }}
            />
          </MenuItem>
        )}

        {/* Settings */}
        <MenuItem onClick={() => handleNavigation("/settings")}>
          <ListItemIcon>
            <Settings size={18} color="#10b981" />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </MenuItem>

        {/* Change Password */}
        <MenuItem onClick={() => handleNavigation("/change-password")}>
          <ListItemIcon>
            <LockKeyhole size={18} color="#10b981" />
          </ListItemIcon>
          <ListItemText primary="Change Password" />
        </MenuItem>

        <Divider sx={{ borderColor: "#334155" }} />

        {/* Logout */}
        <MenuItem onClick={logout} sx={{ color: "#f87171" }}>
          <ListItemIcon>
            <LogOut size={18} color="#f87171" />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </MenuItem>
      </Menu>
    </>
  );
};

export default ProfileDropdown;