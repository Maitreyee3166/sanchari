
import { Box, Button, Paper, Typography } from "@mui/material";
import { ArrowRight, Navigation } from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const PreferredRoute = () => {
  const { pickupAddress, dropAddress } = useAppSelector(
    (state) => state.driver
  );

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        mb: 3,
        borderRadius: 3,
        bgcolor: "#ecfdf5",
        border: "1px solid #a7f3d0",
        display: "flex",
        alignItems: "center",
        gap: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: "#059669",
          color: "white",
          width: 45,
          height: 45,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Navigation size={22} />
      </Box>

      <Box sx={{ flex: 1 }}>
        <Typography sx={{ fontWeight: 700, color: "#065f46", fontSize: 14 }}>
          Your preferred route
        </Typography>

        <Typography sx={{ color: "#047857", fontSize: 13, mt: 0.5 }}>
          {pickupAddress?.address ? (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              <span>
                {pickupAddress.address.split(",").slice(0, 5).join(",")}
              </span>

              <ArrowRight size={20} color="#047857" />

              <span>
                {dropAddress?.address
                  ?.split(",")
                  .slice(0, 5)
                  .join(",") || "Destination unavailable"}
              </span>
            </Box>
          ) : (
            "No Route Selected Yet"
          )}
        </Typography>
      </Box>

      <Button
        variant="outlined"
        sx={{
          borderColor: "#059669",
          color: "#047857",
          textTransform: "none",
          fontWeight: 600,
          display: { xs: "none", sm: "flex" },
        }}
      >
        Edit Route
      </Button>
    </Paper>
  );
};

export default PreferredRoute;
