import { Button, Stack } from "@mui/material";
import { Check, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";

import { reviewDriverApplicationThunk } from "../../../store/slice/admin.slice";
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

const ApplicationActions = () => {
  const dispatch = useAppDispatch();

  const { selectedDriver, isLoading, rejectionReason } =
    useAppSelector((state) => state.admin);

  const isApproved = selectedDriver?.application?.status === "approved";
  const isRejected = selectedDriver?.application?.status === "rejected";

  const handleReview = async (status: "approved" | "rejected") => {
    if (!selectedDriver || isApproved || isRejected || isLoading) return;

    if (status === "rejected" && !rejectionReason.trim()) {
      toast.error("Please enter a rejection reason");
      return;
    }

    try {
      await dispatch(
        reviewDriverApplicationThunk({
          userId: selectedDriver._id,
          status,
          ...(status === "rejected" && { rejectionReason }),
        })
      ).unwrap();

      toast.success(
        status === "approved"
          ? "Driver approved successfully"
          : "Driver application rejected"
      );
    } catch {
      toast.error("Failed to update driver application");
    }
  };

  return (
    <Stack
  direction="row"
  spacing={2}
  sx={{
    mt: 1,
    mb: 2,
    justifyContent: "flex-end",
    width: "100%",
    pr: 3,
  }}
>
  {/* Reject */}
  <Button
    variant="contained"
    disabled={isLoading || isApproved || isRejected}
    startIcon={<XCircle />}
    onClick={() => handleReview("rejected")}
    sx={{
      px: 2.5,
      py: 1,
      borderRadius: 2,
      textTransform: "none",
      fontWeight: 600,
      color: "#fff",
      bgcolor: "#cc3300 !important",
      boxShadow: "none",
      "&:hover": {
        bgcolor: "#a32900 !important",
      },
      "&.Mui-disabled": {
        bgcolor: "#e6a08c !important",
        color: "#fff !important",
      },
    }}
  >
    {isRejected ? "Rejected" : "Reject Application"}
  </Button>

  {/* Approve */}
  <Button
    variant="contained"
    disabled={isLoading || isApproved || isRejected}
    startIcon={isApproved ? <CheckCircle /> : <Check />}
    onClick={() => handleReview("approved")}
    sx={{
      px: 2.5,
      py: 1,
      borderRadius: 2,
      textTransform: "none",
      fontWeight: 600,
      color: "#fff",
      bgcolor: "#006622 !important",
      boxShadow: "none",
      "&:hover": {
        bgcolor: "#004d1a !important",
      },
      "&.Mui-disabled": {
        bgcolor: "#80b38f !important",
        color: "#fff !important",
      },
    }}
  >
    {isApproved ? "Approved" : "Approve Application"}
  </Button>
</Stack>
  );
};

export default ApplicationActions;