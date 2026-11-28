import {
  LayoutDashboard,
  Search,
  CarFront,
  Wallet,
  UserRound,
  Star,
  Settings,
  HelpCircle,
  LogOut,
  ShieldCheck,
  X,
} from "lucide-react";

import {
  Box,
  List,
  Typography,
  Avatar,
  Divider,
  IconButton,
  ListItemButton,
} from "@mui/material";

import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { logoutUserThunk } from "../../store/slice/auth.slice";
import { toast } from "sonner";
import Cookies from "js-cookie";

const Sidebar = () => {

  const dispatch = useAppDispatch();
  
    const { isAuthenticate, role } = useAppSelector((state) => state.auth);
    console.log("Isauth", role, isAuthenticate);
  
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

  const menuItems = [
    {
      title: "Dashboard",
      path: "/driver/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Find Ride Requests",
      path: "/driver/ride-requests",
      icon: Search,
    },
    {
      title: "My Rides",
      path: "/driver/my-rides",
      icon: CarFront,
    },
    {
      title: "Earnings",
      path: "/driver/earnings",
      icon: Wallet,
    },
    {
      title: "Reviews",
      path: "/driver/reviews",
      icon: Star,
    },
    {
      title: "Complaints",
      path: "/driver/complaints",
      icon: UserRound,
    },
    {
      title: "Safety Center",
      path: "/driver/safety-center",
      icon: ShieldCheck,
    },

    {
      title: "Help & Support",
      path: "/driver/support",
      icon: HelpCircle,
    },
    // {
    //   title: "Settings",
    //   path: "/driver/settings",
    //   icon: Settings,
    // },
  ];

  return (
    <>
      <Box
        className={`fixed top-0 left-0 z-50 flex h-screen w-[270px] flex-col border-r border-slate-800 bg-[#0b1220] text-white transition-transform duration-300 lg:sticky lg:top-0 lg:z-30 lg:translate-x-0 
         
        }`}
      >
        {/* Logo */}
        <Box className="flex items-center justify-between px-6 py-6">
          <Box className="flex items-center gap-2">
            <Box className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-900 text-xl font-black text-white shadow-md">
              S
            </Box>   

            <Box>
              <Typography
                sx={{
                  fontSize: 21,
                  fontWeight: 800,
                  color: "#fff",
                  lineHeight: 1.2,
                }}
              >
                Sanchari
              </Typography>
              <Typography
                sx={{
                  fontSize: 10,
                  color: "#94a3b8",
                  letterSpacing: 1.5,
                }}
              >
                DRIVER PANEL
              </Typography>
            </Box>
          </Box>

          <IconButton
            
            sx={{
              color: "#94a3b8",
              display: { xs: "flex", lg: "none" },
            }}
          >
            <X size={20} />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: "#1e293b" }} />

        {/* Navigation */}
        <Box className="flex-1 overflow-y-hidden px-4 py-6">
          <List className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <ListItemButton
                key={item.path}
                component={NavLink}
                to={item.path}
                
                disableRipple
                sx={{
                  borderRadius: "12px",
                  textDecoration: "none",
                  padding: "12px 16px",
                  transition: "all 0.2s ease",
                  "&.active": {
                    backgroundColor: "#10b981",
                    color: "#ffffff",
                    boxShadow: "0 4px 12px rgba(16, 185, 129, 0.2)",
                  },
                  "&:not(.active)": {
                    color: "#94a3b8",
                  },
                  "&:not(.active):hover": {
                    backgroundColor: "#1e293b",
                    color: "#ffffff",
                  },
                }}
              >
                <item.icon size={19} />
                <span className="ml-3 text-sm font-medium">{item.title}</span>
              </ListItemButton>
            ))}
          </List>
        </Box>

        {/* Driver Profile */}
        <Box className="border-t border-slate-800 p-2">
          <Box className="flex items-center gap-3 rounded-xl bg-slate-800/60 p-3">
            <Avatar
              sx={{
                width: 42,
                height: 42,
                bgcolor: "#059669",
                fontWeight: 700,
              }}
            >
              R
            </Avatar>

            <Box className="min-w-0 flex-1">
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#fff",
                }}
              >
                Rahul Sharma
              </Typography>

              <Typography
                sx={{
                  fontSize: 11,
                  color: "#94a3b8",
                }}
              >
                Verified Driver
              </Typography>
            </Box>

            <Box className="h-2 w-2 rounded-full bg-emerald-400" />
          </Box>

          <button
            onClick={logout}
            className="mt-4 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
          >
            <LogOut size={18} />
            Logout
          </button>
        </Box>
      </Box>
    </>
  );
};

export default Sidebar;
