import { Box, Button, Stack, Typography } from "@mui/material";
import { CalendarDays, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const RecentBookingsHeader = () => {
  const navigate = useNavigate();

  return (
    <Stack
      direction="row"
      sx={{
        px: 2.5,
        py: 2.5,
        justifyContent: "space-between",
        alignItems: "center",
        borderColor: "divider",
      }}
    >
      {/* Left: Heading */}
      <Stack
        direction="row"
        spacing={1.5}
        sx={{
          alignItems: "center",
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            width: 46,
            height: 46,
            flexShrink: 0,
            borderRadius: 2.5,
            bgcolor: "primary.light",
            color: "primary.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CalendarDays size={22} />
        </Box>

        <Box sx={{ textAlign: "left" }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: "text.primary",
              lineHeight: 1.4,
            }}
          >
            Recent Bookings
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontSize: 12, mt: 0.5 }}
          >
            Monitor the latest booking activity
          </Typography>
        </Box>
      </Stack>

      {/* Right: View All */}
      <Button
        variant="outlined"
        color="primary"
        size="small"
        endIcon={<ArrowRight size={16} />}
        onClick={() => navigate("/admin/bookings")}
        sx={{
          borderRadius: 2,
          px: 1.8,
          py: 0.8,
          fontWeight: 700,
          fontSize: 12,
          textTransform: "none",
          flexShrink: 0,
          "& .MuiButton-endIcon": {
            transition: "transform 0.2s ease",
          },
          "&:hover .MuiButton-endIcon": {
            transform: "translateX(3px)",
          },
        }}
      >
        View All
      </Button>
    </Stack>
  );
};

export default RecentBookingsHeader;
