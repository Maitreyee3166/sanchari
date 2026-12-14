
import { Stack } from "@mui/material";
import { Star } from "lucide-react";
import type { ReviewStarsProps } from "../../../types/interface/admin/review.interface";

const ReviewStars = ({ rating }: ReviewStarsProps) => {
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

export default ReviewStars;
