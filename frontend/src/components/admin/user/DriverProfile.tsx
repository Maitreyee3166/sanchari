
import {
  Avatar,
  Box,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const DriverProfile = () => {
  const { selectedDriver } = useAppSelector((state) => state.admin);

  const application = selectedDriver?.application;

  if (!selectedDriver) return null;

  const isApproved = application?.status === "approved";
  const isRejected = application?.status === "rejected";

  return (
    <Box
      sx={{
        bgcolor: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: 3,
        p: 2.5,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top accent */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 4,
          bgcolor: "#059669",
        }}
      />

      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        {/* Driver Information */}
        <Stack
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Avatar
            sx={{
              width: 65,
              height: 65,
              bgcolor: "#d1fae5",
              color: "#047857",
              border: "3px solid #a7f3d0",
            }}
          >
            <UserRound size={30} />
          </Avatar>

          <Box>
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: 800,
                color: "#172033",
                mb: 0.7,
              }}
            >
              {selectedDriver.name}
            </Typography>

            <Stack
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 0.8,
                mb: 0.5,
              }}
            >
              <Mail size={14} color="#64748b" />

              <Typography
                sx={{
                  fontSize: 12,
                  color: "#64748b",
                  overflowWrap: "anywhere",
                }}
              >
                {selectedDriver.email}
              </Typography>
            </Stack>

            <Stack
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 0.8,
              }}
            >
              <Phone size={14} color="#64748b" />

              <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                {selectedDriver.phone}
              </Typography>
            </Stack>
          </Box>
        </Stack>

        {/* Application Status */}
        <Chip
          icon={<ShieldCheck size={15} />}
          label={application?.status || "Pending"}
          sx={{
            fontWeight: 700,
            fontSize: 12,
            textTransform: "capitalize",
            borderRadius: 2,
            bgcolor: isApproved
              ? "#d1fae5"
              : isRejected
                ? "#fee2e2"
                : "#fef3c7",
            color: isApproved
              ? "#047857"
              : isRejected
                ? "#dc2626"
                : "#b45309",
            "& .MuiChip-icon": {
              color: "inherit",
            },
          }}
        />
      </Stack>
    </Box>
  );
};

export default DriverProfile;
