import { Box, Typography } from "@mui/material";
import { Star } from "lucide-react";

const ReviewsHeader = () => {
  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
        <Star size={22} color="#059669" />

        <Typography sx={{ fontSize: 22, fontWeight: 700, color: "#0F172A" }}>
          Passenger Reviews
        </Typography>
      </Box>

      <Typography sx={{ fontSize: 13, color: "#64748B" }}>
        See what passengers say about your rides and service.
      </Typography>
    </Box>
  );
};

export default ReviewsHeader;