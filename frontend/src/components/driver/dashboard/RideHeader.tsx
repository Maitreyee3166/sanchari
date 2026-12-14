import {
  Box,
  Button,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const RidesHeader = () => {
  const navigate = useNavigate();

  return (
    <>
      <Box
        sx={{
          px: { xs: 2, md: 2.5 },
          py: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Stack spacing={0.5}>
          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 700,
              color: "#111827",
              letterSpacing: "-0.3px",
            }}
          >
            Upcoming Rides
          </Typography>

          <Typography
            sx={{
              fontSize: 12,
              color: "#64748B",
            }}
          >
            Your next scheduled bookings
          </Typography>
        </Stack>

        <Button
          onClick={() => navigate("/driver/my-rides")}
          endIcon={<ArrowRight size={15} />}
          sx={{
            color: "#059669",
            fontSize: 13,
            fontWeight: 600,
            textTransform: "none",
            whiteSpace: "nowrap",
            borderRadius: 2,
            px: 1.5,
            "&:hover": {
              backgroundColor: "#ECFDF5",
            },
          }}
        >
          View All
        </Button>
      </Box>

      <Divider sx={{ borderColor: "#E5E7EB" }} />
    </>
  );
};

export default RidesHeader;
