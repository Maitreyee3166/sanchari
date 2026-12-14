
import {
  CircularProgress,
  TableBody,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material";

import { useAppSelector } from "../../../hooks/useRedux";

import ReviewUserCell from "./ReviewUserCell";
import ReviewRating from "./ReviewRating";
import ReviewActions from "./ReviewActions";

const ReviewTableContent = () => {
  const {
    adminReviews,
    isFetchingAdminReviews,
  } = useAppSelector((state) => state.review);

  if (isFetchingAdminReviews) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
            <CircularProgress size={28} />
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  if (!adminReviews.length) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
            <Typography color="text.secondary">
              No reviews found.
            </Typography>
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  return (
    <TableBody>
      {adminReviews.map((review) => {
        const user =
          review.reviewerRole === "user"
            ? review.reviewer
            : review.reviewee;

        const driver =
          review.reviewerRole === "driver"
            ? review.reviewer
            : review.reviewee;

        return (
          <TableRow key={review._id} hover>
            <TableCell>
              <ReviewUserCell
                image={user?.image}
                name={user?.name}
                role="Passenger"
              />
            </TableCell>

            <TableCell>
              <ReviewUserCell
                image={driver?.image}
                name={driver?.name}
                role="Driver"
              />
            </TableCell>

            <TableCell>
              <ReviewRating rating={review.rating} />
            </TableCell>

            <TableCell sx={{ maxWidth: 280 }}>
              <Typography
                color="text.secondary"
                sx={{
                  fontSize: 13,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {review.comment || "No comment"}
              </Typography>
            </TableCell>

            <TableCell>
              <Typography sx={{ fontSize: 13 }}>
                {new Date(review.createdAt).toLocaleDateString(
                  "en-IN",
                  {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }
                )}
              </Typography>
            </TableCell>

            <TableCell>
              <ReviewActions />
            </TableCell>
          </TableRow>
        );
      })}
    </TableBody>
  );
};

export default ReviewTableContent;
