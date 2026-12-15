
import {
  Avatar,
  Box,
  Divider,
  FormControlLabel,
  Paper,
  Stack,
  Switch,
  Typography,
  Grid,
} from "@mui/material";

import { CheckCircle, Star } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import { handleOpenDialog } from "../../../store/slice/driver.slice";
import DriverOnlineDialog from "./DriverOnlineDialog";


const DriverProfile = () => {
  const dispatch = useAppDispatch();

  const { isOnline } = useAppSelector((state) => state.driver);
 const { profile } = useAppSelector((state) => state.driverdashboard);

  const handleOnlineChange = (checked: boolean) => {
    if (checked && !isOnline) {
      dispatch(handleOpenDialog());
    }

    // Offline API will be connected when its thunk is available.
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 3 },
        mb: 3,
        borderRadius: 3,
        background: "linear-gradient(110deg, #064E3B, #059669)",
        color: "#FFFFFF",
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{ justifyContent: "space-between", alignItems: "center" }}
        spacing={2}
      >
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Avatar
            sx={{
              width: 58,
              height: 58,
              bgcolor: "#D1FAE5",
              color: "#065F46",
              fontSize: 23,
              fontWeight: 700,
            }}
          >
            {profile?.name.charAt(0).toUpperCase()}
          </Avatar>

          <Box>
            <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
              {profile?.name}
            </Typography>

            <Stack
              direction="row"
              spacing={1}
              sx={{ alignItems: "center", mt: 0.5 }}
            >
              <CheckCircle size={14} color="#A7F3D0" />

              <Typography sx={{ fontSize: 13, color: "#D1FAE5" }}>
                Verified Driver
              </Typography>

              <Typography sx={{ color: "#A7F3D0" }}>•</Typography>

              <Typography sx={{ fontSize: 16, color: "#D1FAE5" }}>
                Driver ID : {profile?.driverApplication?._id}
              </Typography>
            </Stack>
          </Box>
        </Stack>

        <Box
          sx={{
            px: 4,
            py: 1.2,
            borderRadius: 2,
            backgroundColor: "rgba(255,255,255,0.12)",
            width: { xs: "100%", sm: "auto" },
          }}
        >
          <FormControlLabel
            control={
              <Switch
                checked={isOnline}
                onChange={(e) => handleOnlineChange(e.target.checked)}
                color="success"
              />
            }
            label={
              <Typography
                sx={{ fontSize: 16, color: "#FFFFFF", fontWeight: 600 }}
              >
                {isOnline ? "You're Online" : "You're Offline"}
              </Typography>
            }
            sx={{ m: 0 }}
          />
        </Box>
      </Stack>

      <DriverOnlineDialog />

      <Divider
        sx={{
          my: 2.5,
          borderColor: "rgba(255,255,255,0.2)",
        }}
      />

      <Grid container spacing={2}>
        <Grid size={{ xs: 6, sm: 4 }}>
          <Typography sx={{ fontSize: 15, color: "#A7F3D0" }}>
            Vehicle
          </Typography>

          <Typography sx={{ fontSize: 16, fontWeight: 600, mt: 0.5 }}>
            {profile?.driverApplication?.vehicleModel}
          </Typography>
        </Grid>

        <Grid size={{ xs: 6, sm: 4 }}>
          <Typography sx={{ fontSize: 15, color: "#A7F3D0" }}>
            Vehicle Number
          </Typography>

          <Typography sx={{ fontSize: 16, fontWeight: 600, mt: 0.5 }}>
            {profile?.driverApplication?.vehicleNumber}
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Typography sx={{ fontSize: 15, color: "#A7F3D0" }}>
            Driver Rating
          </Typography>

          <Stack
            direction="row"
            sx={{ alignItems: "center", mt: 0.5 }}
            spacing={0.5}
          >
            <Star size={16} fill="#FACC15" color="#FACC15" />

            <Typography sx={{ fontSize: 16, fontWeight: 600 }}>
              4.8 / 5
            </Typography>
          </Stack>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default DriverProfile;
