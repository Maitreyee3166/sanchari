
import { IconButton, Stack, Tooltip } from "@mui/material";
import { Eye, Trash } from "lucide-react";

const ReviewActions = () => {
  return (
    <Stack direction="row" spacing={1}>
      <Tooltip title="View Review">
        <IconButton
          size="small"
          sx={{ color: "primary.main" }}
          aria-label="View review"
        >
          <Eye size={18} />
        </IconButton>
      </Tooltip>

      <Tooltip title="Delete Review">
        <IconButton
          size="small"
          sx={{ color: "error.main" }}
          aria-label="Delete review"
        >
          <Trash size={18} />
        </IconButton>
      </Tooltip>
    </Stack>
  );
};

export default ReviewActions;
