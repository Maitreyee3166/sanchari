
import {
  Box,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import {
  CarFront,
  Car,
  Tag,
  FileBadge,
} from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const VehicleDetails = () => {
  const { selectedDriver } = useAppSelector((state) => state.admin);

  const application = selectedDriver?.application;

  if (!application) return null;

  const vehicleDetails = [
    {
      label: "Vehicle Model",
      value: application.vehicleModel,
      icon: Car,
    },
    {
      label: "Vehicle Type",
      value: application.vehicleType,
      icon: Tag,
    },
    {
      label: "License Number",
      value: application.licenseNumber,
      icon: FileBadge,
    },
  ];

  return (
    <Box
      sx={{
        bgcolor: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: 3,
        p: 2.5,
      }}
    >
      {/* Header */}
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 1.5,
          mb: 2.5,
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "#d1fae5",
            borderRadius: 2,
          }}
        >
          <CarFront size={21} color="#059669" />
        </Box>

        <Box>
          <Typography
            sx={{
              fontSize: 15,
              fontWeight: 800,
              color: "#172033",
            }}
          >
            Vehicle Information
          </Typography>

          <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
            Registered vehicle details
          </Typography>
        </Box>
      </Stack>

      {/* Details */}
      <Grid container spacing={2}>
        {vehicleDetails.map((item) => {
          const Icon = item.icon;

          return (
            <Grid size={{ xs: 12, sm: 4 }} key={item.label}>
              <Box
                sx={{
                  height: "100%",
                  p: 2,
                  bgcolor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: 2.5,
                  transition: "all 0.2s ease",
                  "&:hover": {
                    borderColor: "#6ee7b7",
                    bgcolor: "#f0fdf4",
                  },
                }}
              >
                <Stack
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 1,
                    mb: 1.5,
                  }}
                >
                  <Icon size={16} color="#059669" />

                  <Typography
                    sx={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: "#64748b",
                    }}
                  >
                    {item.label}
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#172033",
                    overflowWrap: "anywhere",
                  }}
                >
                  {item.value || "Not provided"}
                </Typography>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default VehicleDetails;
