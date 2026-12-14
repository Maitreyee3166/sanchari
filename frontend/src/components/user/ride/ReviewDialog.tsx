import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Rating,
  Typography,
  TextField,
  Box,
  CircularProgress,
} from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { closeReviewDialog, createReviewThunk, setReviewComment, setReviewRating } from "../../../store/slice/review.slice";

const ReviewDialog = () => {

    console.log("Review dialog is opening");
    
  const dispatch = useAppDispatch();

  const {
    bookingId,
    rating,
    comment,
    isOpen,
    isLoading,
    isError,
  } = useAppSelector((state) => state.review);

  console.log("Review dialog state:", {
  isOpen,
  bookingId,
});

  const handleSubmit = () => {
    if (!bookingId || !rating) return;

    dispatch(
      createReviewThunk({
        bookingId,
        rating,
        comment,
        tags: [],
      })
    );
  };

  return (
    <Dialog
      open={isOpen}
      onClose={() => {
        if (!isLoading) {
          dispatch(closeReviewDialog());
        }
      }}
      fullWidth
      maxWidth="xs"
    >
      <DialogTitle sx={{textAlign: "center"}}>
        <Typography variant="h5" sx={{fontWeight: 700}}>
          Rate Your Ride
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{mt: 1}}>
          How was your experience with your driver?
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box
          sx={{display:"flex",
          flexDirection:"column",
          alignItems:"center",
          gap:2,
          py: 2}}
      
        >
          <Rating
            value={rating}
            onChange={(_, newValue) => {
              dispatch(setReviewRating(newValue || 0));
            }}
            size="large"
            precision={1}
          />

          <Typography sx={{fontWeight: 600}}>
            {rating === 0
              ? "Select your rating"
              : `${rating} out of 5 stars`}
          </Typography>
        </Box>

        <TextField
          fullWidth
          multiline
          rows={3}
          label="Write your review"
          placeholder="Share your experience..."
          value={comment}
          onChange={(e) =>
            dispatch(setReviewComment(e.target.value))
          }
        />

        {isError && (
          <Typography color="error" sx={{mt: 2}}>
            {isError}
          </Typography>
        )}
      </DialogContent>

      <DialogActions
        sx={{
          flexDirection: "column",
          p: 3,
          gap: 1,
        }}
      >
        <Button
          fullWidth
          variant="contained"
          disabled={!rating || isLoading}
          onClick={handleSubmit}
          sx={{
            bgcolor: "#059669",
            py: 1.2,
            "&:hover": {
              bgcolor: "#047857",
            },
          }}
        >
          {isLoading ? (
            <CircularProgress size={22} color="inherit" />
          ) : (
            "Submit Review"
          )}
        </Button>

        <Button
          fullWidth
          color="inherit"
          disabled={isLoading}
          onClick={() => dispatch(closeReviewDialog())}
        >
          Skip for Now
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ReviewDialog;