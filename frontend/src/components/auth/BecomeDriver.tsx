import { Box, Typography, Button, Chip } from "@mui/material";

import {
  CarFront,
  ArrowRight,
  ShieldCheck,
  Wallet,
  MapPin,
} from "lucide-react";
import { useAppDispatch } from "../../hooks/useRedux";
import { handleOpenDriverDialog } from "../../store/slice/auth.slice";
import DriverApplicationDialog from "../../components/auth/DriverApplicationDialog";


const BecomeDriver = () => {
  const dispatch = useAppDispatch();

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        // borderRadius: 2,
        // p: { xs: 3, md: 4 },
        background:
          "linear-gradient(120deg, #062e2b 0%, #064e45 55%, #0f766e 100%)",
        color: "#fff",
        boxShadow: "0 12px 35px rgba(15,118,110,0.18)",
      }}
    >
      <section className="mx-auto max-w-6xl py-5">
        {/* Decorative circles */}
        <Box
          sx={{
            position: "absolute",
            width: 240,
            height: 240,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.05)",
            right: -70,
            top: -100,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 180,
            height: 180,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.04)",
            right: 100,
            bottom: -130,
          }}
        />

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 3,
          }}
        >
          {/* Left content */}
          <Box sx={{ flex: 1, minWidth: 240 }}>
            <Chip
              icon={<ShieldCheck size={15} color="#a7f3d0" />}
              label="DRIVE WITH SANCHARI"
              size="small"
              sx={{
                mb: 2,
                color: "#a7f3d0",
                bgcolor: "rgba(167,243,208,0.12)",
                fontWeight: 700,
                letterSpacing: 1,
              }}
            />

            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                fontSize: { xs: 25, md: 34 },
                lineHeight: 1.2,
                mb: 1.5,
              }}
            >
              Your Journey.
              <br />
              Your Earnings.
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 3 }}>
              {[
                { icon: <Wallet size={17} />, text: "Earn on your route" },
                { icon: <MapPin size={17} />, text: "Travel your way" },
              ].map((item) => (
                <Box
                  key={item.text}
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  {item.icon}
                  <Typography sx={{ fontSize: 12 }} color="#d1fae5">
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Button
              variant="contained"
              endIcon={<ArrowRight size={18} />}
              sx={{
                bgcolor: "#fff",
                color: "#065f46",
                fontWeight: 700,
                px: 3,
                py: 1.3,
                borderRadius: 2,
                textTransform: "none",
                "&:hover": {
                  bgcolor: "#d1fae5",
                },
              }}
              onClick={() => dispatch(handleOpenDriverDialog())}
            >
              Become a Driver
            </Button>

            <DriverApplicationDialog />
          </Box>

          {/* Right illustration */}
          <Box
            sx={{
              display: { xs: "none", sm: "flex" },
              width: { sm: 150, md: 190 },
              height: 150,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.09)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <CarFront size={100} strokeWidth={1.2} color="#a7f3d0" />
          </Box>
        </Box>
      </section>
    </Box>
  );
};

export default BecomeDriver;
