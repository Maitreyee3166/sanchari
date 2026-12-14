
import { Avatar, Box, Stack, Typography } from "@mui/material";
import type { ReviewUserCellProps } from "../../../types/interface/admin/review.interface";

const ReviewUserCell = ({
  image,
  name,
  role,
}: ReviewUserCellProps) => {
    
  const isPassenger = role === "Passenger";

  return (
    <Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
      <Avatar
        src={image || undefined}
        sx={{
          bgcolor: isPassenger ? "#d1fae5" : "#dbeafe",
          color: isPassenger ? "#047857" : "#1d4ed8",
          width: 35,
          height: 35,
          fontSize: 14,
        }}
      >
        {name?.charAt(0) || (isPassenger ? "U" : "D")}
      </Avatar>

      <Box>
        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
          {name || "Unknown"}
        </Typography>

        <Typography sx={{ fontSize: 12, color: "#64748b" }}>
          {role}
        </Typography>
      </Box>
    </Stack>
  );
};

export default ReviewUserCell;
