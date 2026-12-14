import {
  Box,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import { X } from "lucide-react";

import { useAppDispatch } from "../../../hooks/useRedux";
import { handleCloseApplicationDialog } from "../../../store/slice/admin.slice";

const ApplicationHeader = () => {
  const dispatch = useAppDispatch();

  return (
    <DialogTitle
      sx={{
        px: 3,
        py: 2.5,
        bgcolor: "#0f172a",
        color: "#fff",
      }}
    >
      <Stack
        sx={{direction: "row",
        alignItems: "center",
        justifyContent: "space-between"}}
      >
        <Box>
          <Typography sx={{ fontSize: 19, fontWeight: 800 }}>
            Driver Application Review
          </Typography>

          <Typography sx={{ fontSize: 12, mt: 0.5, color: "#94a3b8" }}>
            Review driver details before making a decision
          </Typography>
        </Box>

        <IconButton
          onClick={() => dispatch(handleCloseApplicationDialog())}
          sx={{ color: "#fff" }}
        >
          <X size={20} />
        </IconButton>
      </Stack>
    </DialogTitle>
  );
};

export default ApplicationHeader;