import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { handleOpenAuthDialog } from "../../store/slice/auth.slice";
import AuthDialog from "../../components/auth/AuthDialog";
import { Badge, Button, IconButton } from "@mui/material";
import ProfileDropdown from "../../components/ProfileDropdown";
import { Bell } from "lucide-react";
import NotificationDropdown from "../../components/NotificationDropdown";
import { toggleNotificationDropdown } from "../../store/slice/notification.slice";

const Navbar = () => {
  const dispatch = useAppDispatch();

  const { isAuthenticate } = useAppSelector((state) => state.auth);

  const { unreadCount, isDropdownOpen } = useAppSelector(
    (state) => state.notification,
  );

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-[20px] font-semibold tracking-wide transition-all duration-300
    ${isActive
      ? "text-emerald-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-gradient-to-r after:from-emerald-300 after:to-teal-300"
      : "text-slate-200 hover:text-emerald-200"
    }`;

  return (
     <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-gradient-to-r from-[#061B2D] via-[#092D3A] to-[#061B2D] text-white shadow-[0_8px_30px_rgba(2,20,30,0.25)]">

      <div className="mx-auto flex h-[72px] w-full max-w-[1600px] justify-between px-4 sm:px-7 lg:px-8">

        {/* Logo */}
        <NavLink to="/" className="group flex shrink-0 items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/5 bg-gradient-to-br from-emerald-400 to-teal-800 text-xl font-black text-white shadow-lg transition-all duration-300 group-hover:rotate-3 group-hover:scale-105">
            S
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-white">
            Sanchari
          </span>
        </NavLink>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex lg:gap-10">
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

        {/* Right actions */}
        <div className="relative flex items-center gap-2 sm:gap-3">

          {/* Notifications */}
          <IconButton
            onClick={() => dispatch(toggleNotificationDropdown())}
            aria-label="Notifications"
            sx={{
              color: "#FFFFFF",
              width: 42,
              height: 42,
              border: "1px solid rgba(255,255,255,0.12)",
              backgroundColor: "rgba(255,255,255,0.06)",
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: "rgba(45,212,191,0.18)",
                color: "#FFFFFF",
              },
            }}
          >
            <Badge
              badgeContent={unreadCount}
              color="error"
              max={99}
              overlap="circular"
            >
              <Bell size={20} />
            </Badge>
          </IconButton>

          {isDropdownOpen && <NotificationDropdown />}

          {/* Authentication */}
          {isAuthenticate ? (
            <ProfileDropdown />
          ) : (
            <Button
              onClick={() => dispatch(handleOpenAuthDialog())}
              variant="contained"
              sx={{
                borderRadius: "12px",
                background: "linear-gradient(135deg, #10B981 0%, #0D9488 50%, #0F766E 100%)",
                color: "#FFFFFF",
                px: 3,
                py: 1.2,
                fontSize: "14px",
                fontWeight: 800,
                textTransform: "none",
                letterSpacing: "0.3px",
                boxShadow: "0 6px 20px rgba(45, 212, 191, 0.22)",
                transition: "all 0.3s ease",
                "&:hover": {
                  background: "linear-gradient(135deg, #6EE7B7 0%, #5EEAD4 50%, #67E8F9 100%)",
                  transform: "translateY(-3px)",
                  boxShadow: "0 10px 26px rgba(45, 212, 191, 0.35)",
                  color: "black",
                },
                "&:active": {
                  transform: "scale(0.97)",
                },
              }}
            >
              Login
            </Button>
          )}

          <Button
            onClick={() => dispatch(handleOpenAuthDialog())}
            variant="contained"
            sx={{
              borderRadius: "12px",
              background: "linear-gradient(135deg, #10B981 0%, #0D9488 50%, #0F766E 100%)",
              color: "#FFFFFF",
              px: 3,
              py: 1.2,
              fontSize: "14px",
              fontWeight: 800,
              textTransform: "none",
              letterSpacing: "0.3px",
              border: "1px solid rgba(255,255,255,0.2)",
              boxShadow: "0 5px 16px rgba(37,99,235,0.3)",
              transition: "all 0.3s ease",
              "&:hover": {
                background: "linear-gradient(135deg, #6EE7B7 0%, #5EEAD4 50%, #67E8F9 100%)",
                transform: "translateY(-3px)",
                boxShadow: "0 10px 26px rgba(45, 212, 191, 0.35)",
                color: "black",
              },
              "&:active": {
                transform: "scale(0.97)",
              },
            }}
          >
            SOS
          </Button>

          <AuthDialog />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
