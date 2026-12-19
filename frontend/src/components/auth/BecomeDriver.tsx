// import { Box, Typography, Button, Chip } from "@mui/material";

// import {
//   CarFront,
//   ArrowRight,
//   ShieldCheck,
//   Wallet,
//   MapPin,
// } from "lucide-react";
// import { useAppDispatch } from "../../hooks/useRedux";
// import { handleOpenDriverDialog } from "../../store/slice/auth.slice";
// import DriverApplicationDialog from "../../components/auth/DriverApplicationDialog";


// const BecomeDriver = () => {
//   const dispatch = useAppDispatch();

//   return (
//     <Box
//       sx={{
//         position: "relative",
//         overflow: "hidden",
//         // borderRadius: 2,
//         // p: { xs: 3, md: 4 },
//         background:
//           "linear-gradient(120deg, #062e2b 0%, #064e45 55%, #0f766e 100%)",
//         color: "#fff",
//         boxShadow: "0 12px 35px rgba(15,118,110,0.18)",
//       }}
//     >
//       <section className="mx-auto max-w-6xl py-5">
//         {/* Decorative circles */}
//         <Box
//           sx={{
//             position: "absolute",
//             width: 240,
//             height: 240,
//             borderRadius: "50%",
//             bgcolor: "rgba(255,255,255,0.05)",
//             right: -70,
//             top: -100,
//           }}
//         />

//         <Box
//           sx={{
//             position: "absolute",
//             width: 180,
//             height: 180,
//             borderRadius: "50%",
//             bgcolor: "rgba(255,255,255,0.04)",
//             right: 100,
//             bottom: -130,
//           }}
//         />

//         <Box
//           sx={{
//             position: "relative",
//             zIndex: 1,
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             flexWrap: "wrap",
//             gap: 3,
//           }}
//         >
//           {/* Left content */}
//           <Box sx={{ flex: 1, minWidth: 240 }}>
//             <Chip
//               icon={<ShieldCheck size={15} color="#a7f3d0" />}
//               label="DRIVE WITH SANCHARI"
//               size="small"
//               sx={{
//                 mb: 2,
//                 color: "#a7f3d0",
//                 bgcolor: "rgba(167,243,208,0.12)",
//                 fontWeight: 700,
//                 letterSpacing: 1,
//               }}
//             />

//             <Typography
//               variant="h4"
//               sx={{
//                 fontWeight: 800,
//                 fontSize: { xs: 25, md: 34 },
//                 lineHeight: 1.2,
//                 mb: 1.5,
//               }}
//             >
//               Your Journey.
//               <br />
//               Your Earnings.
//             </Typography>

//             <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 3 }}>
//               {[
//                 { icon: <Wallet size={17} />, text: "Earn on your route" },
//                 { icon: <MapPin size={17} />, text: "Travel your way" },
//               ].map((item) => (
//                 <Box
//                   key={item.text}
//                   sx={{ display: "flex", alignItems: "center", gap: 1 }}
//                 >
//                   {item.icon}
//                   <Typography sx={{ fontSize: 12 }} color="#d1fae5">
//                     {item.text}
//                   </Typography>
//                 </Box>
//               ))}
//             </Box>

//             <Button
//               variant="contained"
//               endIcon={<ArrowRight size={18} />}
//               sx={{
//                 bgcolor: "#fff",
//                 color: "#065f46",
//                 fontWeight: 700,
//                 px: 3,
//                 py: 1.3,
//                 borderRadius: 2,
//                 textTransform: "none",
//                 "&:hover": {
//                   bgcolor: "#d1fae5",
//                 },
//               }}
//               onClick={() => dispatch(handleOpenDriverDialog())}
//             >
//               Become a Driver
//             </Button>

//             <DriverApplicationDialog />
//           </Box>

//           {/* Right illustration */}
//           <Box
//             sx={{
//               display: { xs: "none", sm: "flex" },
//               width: { sm: 150, md: 190 },
//               height: 150,
//               alignItems: "center",
//               justifyContent: "center",
//               borderRadius: "50%",
//               bgcolor: "rgba(255,255,255,0.09)",
//               border: "1px solid rgba(255,255,255,0.12)",
//             }}
//           >
//             <CarFront size={100} strokeWidth={1.2} color="#a7f3d0" />
//           </Box>
//         </Box>
//       </section>
//     </Box>
//   );
// };

// export default BecomeDriver;




import { Box, Typography, Button, Chip } from "@mui/material";

import {
  CarFront,
  ArrowRight,
  ShieldCheck,
  Wallet,
  MapPin,
  Sparkles,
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
        background:
          "linear-gradient(120deg, #071B2B 0%, #0B3040 48%, #075B58 100%)",
        color: "#fff",
        boxShadow: "0 18px 50px rgba(7, 27, 43, 0.16)",
      }}
    >
      {/* Cross Pattern */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.12,
          backgroundImage: `
            linear-gradient(45deg, rgba(94,234,212,0.5) 1px, transparent 1px),
            linear-gradient(-45deg, rgba(94,234,212,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "34px 34px",
          pointerEvents: "none",
        }}
      />

      {/* Aurora Glows */}
      <Box
        sx={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          bgcolor: "rgba(20,184,166,0.18)",
          filter: "blur(100px)",
          top: -220,
          right: -80,
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 350,
          height: 350,
          borderRadius: "50%",
          bgcolor: "rgba(14,165,233,0.15)",
          filter: "blur(100px)",
          bottom: -220,
          left: "25%",
          pointerEvents: "none",
        }}
      />

      {/* Decorative Rings */}
      <Box
        sx={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          border: "1px solid rgba(167,243,208,0.12)",
          right: -100,
          top: -100,
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 220,
          height: 220,
          borderRadius: "50%",
          border: "1px solid rgba(103,232,249,0.12)",
          right: -60,
          top: -60,
          pointerEvents: "none",
        }}
      />

      {/* Top Accent */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "3px",
          background:
            "linear-gradient(90deg, transparent, #34d399, #22d3ee, #34d399, transparent)",
          boxShadow: "0 0 18px rgba(45,212,191,0.5)",
        }}
      />

      <section className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-14">

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 4,
          }}
        >
          {/* Left Content */}
          <Box sx={{ flex: 1, minWidth: 240 }}>

            {/* Badge */}
            <Chip
              icon={<ShieldCheck size={15} color="#6ee7b7" />}
              label="DRIVE WITH SANCHARI"
              size="small"
              sx={{
                mb: 2.5,
                height: 32,
                color: "#a7f3d0",
                bgcolor: "rgba(52,211,153,0.10)",
                border: "1px solid rgba(110,231,183,0.25)",
                fontWeight: 800,
                letterSpacing: 1.2,
                "& .MuiChip-icon": {
                  ml: 1,
                },
              }}
            />

            {/* Heading */}
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                fontSize: { xs: 28, sm: 32, md: 39 },
                lineHeight: 1.2,
                letterSpacing: "-1px",
                mb: 1.5,
              }}
            >
              Your Journey.
              <br />
              <Box
                component="span"
                sx={{
                  background:
                    "linear-gradient(90deg, #6ee7b7, #67e8f9)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Your Earnings.
              </Box>
            </Typography>

            <Typography
              sx={{
                color: "#b7d5d8",
                fontSize: { xs: 13, sm: 14 },
                lineHeight: 1.9,
                maxWidth: 480,
                mb: 3,
              }}
            >
              Turn your everyday journeys into opportunities. Share your
              route, connect with passengers, and earn while travelling.
            </Typography>

            {/* Benefits */}
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: { xs: 2, sm: 3 },
                mb: 3.5,
              }}
            >
              {[
                {
                  icon: <Wallet size={17} />,
                  text: "Earn on your route",
                },
                {
                  icon: <MapPin size={17} />,
                  text: "Travel your way",
                },
              ].map((item) => (
                <Box
                  key={item.text}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    color: "#d1fae5",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 32,
                      height: 32,
                      borderRadius: "10px",
                      bgcolor: "rgba(110,231,183,0.10)",
                      border: "1px solid rgba(110,231,183,0.18)",
                      color: "#6ee7b7",
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* CTA */}
            <Button
              variant="contained"
              endIcon={<ArrowRight size={18} />}
              onClick={() => dispatch(handleOpenDriverDialog())}
              sx={{
                bgcolor: "#a7f3d0",
                color: "#073B36",
                fontWeight: 800,
                px: 3.5,
                py: 1.5,
                borderRadius: "12px",
                textTransform: "none",
                fontSize: 14,
                boxShadow: "0 8px 25px rgba(52,211,153,0.18)",
                transition: "all 0.3s ease",
                "&:hover": {
                  bgcolor: "#d1fae5",
                  transform: "translateY(-3px)",
                  boxShadow: "0 12px 30px rgba(52,211,153,0.28)",
                },
              }}
            >
              Become a Driver
            </Button>

            <DriverApplicationDialog />
          </Box>

          {/* Right Illustration */}
          <Box
            sx={{
              position: "relative",
              display: { xs: "none", sm: "flex" },
              width: { sm: 180, md: 230 },
              height: { sm: 180, md: 230 },
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {/* Outer Ring */}
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                border: "1px dashed rgba(167,243,208,0.35)",
              }}
            />

            {/* Inner Glow */}
            <Box
              sx={{
                position: "absolute",
                width: "78%",
                height: "78%",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(45,212,191,0.22), rgba(14,116,144,0.08) 65%, transparent)",
                border: "1px solid rgba(167,243,208,0.2)",
                boxShadow: "0 0 45px rgba(45,212,191,0.10)",
              }}
            />

            {/* Car Icon */}
            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "65%",
                height: "65%",
                borderRadius: "50%",
                background:
                  "linear-gradient(145deg, rgba(167,243,208,0.16), rgba(34,211,238,0.08))",
                border: "1px solid rgba(167,243,208,0.25)",
                backdropFilter: "blur(12px)",
              }}
            >
              <CarFront
                size={100}
                strokeWidth={1.2}
                color="#a7f3d0"
              />
            </Box>

            {/* Floating Sparkle */}
            <Box
              sx={{
                position: "absolute",
                top: 12,
                right: 25,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 38,
                height: 38,
                borderRadius: "12px",
                bgcolor: "rgba(255,255,255,0.10)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#67e8f9",
                backdropFilter: "blur(10px)",
              }}
            >
              <Sparkles size={19} />
            </Box>

            {/* Floating Badge */}
            <Box
              sx={{
                position: "absolute",
                bottom: 12,
                left: 0,
                px: 1.8,
                py: 1,
                borderRadius: "12px",
                bgcolor: "rgba(255,255,255,0.10)",
                border: "1px solid rgba(255,255,255,0.15)",
                backdropFilter: "blur(12px)",
                color: "#d1fae5",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 0.5,
              }}
            >
              <Box
                component="span"
                sx={{
                  display: "inline-block",
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: "#34d399",
                  mr: 1,
                }}
              />
              YOUR NEXT OPPORTUNITY
            </Box>
          </Box>
        </Box>
      </section>
    </Box>
  );
};

export default BecomeDriver;
