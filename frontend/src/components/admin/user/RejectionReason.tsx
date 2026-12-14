import {
  Box,
  TextField,
  Typography,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import { handleRejectionReason } from "../../../store/slice/admin.slice";

const RejectionReason = () => {
  const dispatch = useAppDispatch();

  const { rejectionReason } = useAppSelector(
    (state) => state.admin
  );

  return (
    <Box
      sx={{
        bgcolor: "#fff",
        border: "1px solid #e2e8f0",
        borderRadius: 2.5,
        p: 2.5,
      }}
    >
      <Typography
        sx={{ fontWeight: 800, mb: 1 }}
        color="#172033"
      >
        Rejection Reason

        <Typography
          component="span"
          sx={{
            fontSize: 12,
            color: "#94a3b8",
            ml: 1,
          }}
        >
          (Optional)
        </Typography>
      </Typography>

      <TextField
        fullWidth
        multiline
        rows={3}
        placeholder="Enter the reason if you decide to reject this application..."
        value={rejectionReason}
        onChange={(event) =>
          dispatch(handleRejectionReason(event.target.value))
        }
        size="small"
      />
    </Box>
  );
};

export default RejectionReason;