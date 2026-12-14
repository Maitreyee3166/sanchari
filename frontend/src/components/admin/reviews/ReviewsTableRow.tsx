
import {
  Avatar,
  Box,
  Stack,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material";

import ReviewStars from "./ReviewStars";
import { formatReviewDate } from "../../../services/helper/reviewsTable.data";
import type { ReviewsTableRowProps } from "../../../types/interface/admin/review.interface";

const ReviewsTableRow = ({ review }: ReviewsTableRowProps) => {
  const user =
    review.reviewerRole === "user"
      ? review.reviewer
      : review.reviewee;

  const driver =
    review.reviewerRole === "driver"
      ? review.reviewer
      : review.reviewee;

  return (
    <TableRow hover>
      {/* Passenger */}
      <TableCell>
        <Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
          <Avatar
            src={user?.image || undefined}
            sx={{
              bgcolor: "success.light",
              color: "success.dark",
              width: 35,
              height: 35,
              fontSize: 14,
            }}
          >
            {user?.name?.charAt(0) || "U"}
          </Avatar>

          <Box>
            <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
              {user?.name || "Unknown"}
            </Typography>

            <Typography color="text.secondary" sx={{ fontSize: 12 }}>
              Passenger
            </Typography>
          </Box>
        </Stack>
      </TableCell>

      {/* Driver */}
      <TableCell>
        <Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
          <Avatar
            src={driver?.image || undefined}
            sx={{
              bgcolor: "info.light",
              color: "info.dark",
              width: 35,
              height: 35,
              fontSize: 14,
            }}
          >
            {driver?.name?.charAt(0) || "D"}
          </Avatar>

          <Box>
            <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
              {driver?.name || "Unknown"}
            </Typography>

            <Typography color="text.secondary" sx={{ fontSize: 12 }}>
              Driver
            </Typography>
          </Box>
        </Stack>
      </TableCell>

      {/* Rating */}
      <TableCell>
        <ReviewStars rating={review.rating} />
      </TableCell>

      {/* Comment */}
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

      {/* Date */}
      <TableCell>
        <Typography sx={{ fontSize: 13 }}>
          {formatReviewDate(review.createdAt)}
        </Typography>
      </TableCell>

      {/* Read-only column */}
      <TableCell />
    </TableRow>
  );
};

export default ReviewsTableRow;
