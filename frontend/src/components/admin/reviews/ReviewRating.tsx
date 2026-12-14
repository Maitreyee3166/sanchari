import { Stack } from "@mui/material";
import { Star } from "lucide-react";

interface ReviewRatingProps {
  rating: number;
}

const ReviewRating = ({ rating }: ReviewRatingProps) => {
  return (
    <Stack direction="row" spacing={0.3}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={15}
          fill={star <= rating ? "#f59e0b" : "none"}
          color={star <= rating ? "#f59e0b" : "#cbd5e1"}
        />
      ))}
    </Stack>
  );
};

export default ReviewRating;
