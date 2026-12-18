import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import {
  handleOpenAuthDialog,
  // logoutUserThunk,
} from "../../store/slice/auth.slice";
import AuthDialog from "../../components/auth/AuthDialog";
import { Badge, Button, IconButton } from "@mui/material";
// import Cookies from "js-cookie";
// import { toast } from "sonner";
import ProfileDropdown from "../../components/ProfileDropdown";
import { Bell } from "lucide-react";
import NotificationDropdown from "../../components/NotificationDropdown";
import { toggleNotificationDropdown } from "../../store/slice/notification.slice";

const Navbar = () => {
  const dispatch = useAppDispatch();

  const { isAuthenticate, role } = useAppSelector((state) => state.auth);
  console.log("Isauth", role, isAuthenticate);

  const { unreadCount, isDropdownOpen } = useAppSelector(
    (state) => state.notification,
  )

  // const logout = async () => {
  //   const refreshToken = Cookies.get("refreshToken");
  //   if (refreshToken) {
  //     const response = await dispatch(logoutUserThunk(refreshToken)).unwrap();
  //     console.log("logout response", response);
  //     if (response?.success) {
  //       toast.success(response?.message);
  //     } else {
  //       toast.error(response?.message);
  //     }
  //   }
  // };
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `text-xl font-medium transition-colors cursor-pointer ${
      isActive ? "text-yellow-400" : "text-white hover:text-emerald-300"
    }`;

  return (
     <nav className="fixed left-0 top-0 z-50 flex w-full items-center justify-between bg-gradient-to-r from-emerald-950 to-teal-700 px-4 py-3 text-white shadow-lg backdrop-blur-xl sm:px-7"> 
      {/* Logo */}
      <NavLink to="/" className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-900 text-xl font-black text-white shadow-md">
          S
        </div>

        <span className="text-xl font-bold tracking-tight text-white">
          Sanchari
        </span>
      </NavLink>

      {/* Desktop navigation */}
      <div className="hidden items-center gap-8 md:flex">
        <NavLink to="/" className={navClass}>
          Home
        </NavLink>

        <NavLink to="/about" className={navClass}>
          About
        </NavLink>

        <NavLink to="/ride" className={navClass}>
          Ride
        </NavLink>

        <NavLink to="/safety" className={navClass}>
          Safety
        </NavLink>

        <NavLink to="/contact" className={navClass}>
          Contact Us
        </NavLink>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-2">
        <IconButton
            onClick={() => dispatch(toggleNotificationDropdown())}
            sx={{ color: "#fff" }}
          >
            <Badge 
            badgeContent={unreadCount} 
            color="error">
              <Bell size={21} />
            </Badge>
          </IconButton>

{isDropdownOpen && <NotificationDropdown />}

        {/* <button
          type="button"
          className="cursor-pointer rounded-xl bg-slate-900 px-4 py-2.5 text-xl text-white shadow-md transition hover:bg-emerald-900"
          onClick={() => dispatch(handleOpenAuthDialog())}
        >
          Log in
        </button> */}

        {isAuthenticate ? (
          // <Button
          //   onClick={logout}
          //   sx={{
          //     color: "primary.contrastText",
          //     textTransform: "none",
          //     border: "1px solid",
          //     fontSize: "18px",
          //     padding: "6px 16px",
          //     borderColor: "rgba(255,255,255,0.5)",
          //     "&:hover": {
          //       backgroundColor: "primary.dark",
          //     },
          //   }}
          // >
          //   Logout
          // </Button>
          <ProfileDropdown />
        ) : (
          <Button
            onClick={() => dispatch(handleOpenAuthDialog())}
            sx={{
              cursor: "pointer",
              borderRadius: "12px",
              backgroundColor: "#0f172a",
              padding: "6px 16px",
              fontSize: "20px",
              color: "#fff",
              textTransform: "none",
              boxShadow: 2,
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: "#064e3b",
              },
            }}
          >
            Login
          </Button>
        )}

        <AuthDialog />
        {/* <NavLink
          to="/ride"
          className="mr-2 cursor-pointer rounded-xl bg-slate-900 px-4 py-2.5 text-xl text-white shadow-md transition hover:bg-emerald-900 sm:mr-8"
        >
          <button>Book Ride</button>
        </NavLink> */}
      </div>
    </nav>
  );
};

export default Navbar;
