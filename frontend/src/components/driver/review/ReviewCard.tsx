import {
  Avatar,
  Box,
  Chip,
  Rating,
  Stack,
  Typography,
} from "@mui/material";

import {
  MapPin,
  MapPinCheck,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

interface ReviewCardProps {
  reviewId: string;
}

const ReviewCard = ({ reviewId }: ReviewCardProps) => {
  const review = useAppSelector((state) =>
    state.review.reviews.find((item) => item._id === reviewId)
  );

  if (!review) return null;

  const formatDate = (date?: string) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getInitials = (name?: string) => {
    if (!name) return "P";

    return name
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 2.5 },
        border: "1px solid #e2e8f0",
        borderRadius: 3,
        bgcolor: "#fff",
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: "#a7f3d0",
          boxShadow: "0 4px 16px rgba(15,23,42,0.05)",
        },
      }}
    >
      {/* Passenger Information */}
      <Stack
        direction="row"
        spacing={1.5}
        sx={{ alignItems: "center" }}
      >
        <Avatar
          src={review.reviewerId?.profileImage || ""}
          sx={{
            width: 46,
            height: 46,
            bgcolor: "#d1fae5",
            color: "#047857",
            fontWeight: 700,
          }}
        >
          {getInitials(review.reviewerId?.name)}
        </Avatar>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontWeight: 700 }} color="#0f172a">
            {review.reviewerId?.name || "Passenger"}
          </Typography>

          <Rating
            value={review.rating ?? 0}
            readOnly
            size="small"
          />
        </Box>

        <Box sx={{ textAlign: "right", flexShrink: 0 }}>
          <Typography sx={{ fontSize: 11 }} color="#94a3b8">
            RIDE #
            {review.ride?._id?.slice(-5) ||
              review.bookingId?.slice(-5)}
          </Typography>

          {/* Ride Information */}
          {review.ride && (
            <Stack
              direction="row"
              useFlexGap
              spacing={1}
              sx={{ mt: 1.5, flexWrap: "wrap" }}
            >
              {review.ride.departureTime && (
                <Chip
                  icon={<CalendarDays size={14} />}
                  label={formatDate(review.ride.departureTime)}
                  size="small"
                  sx={{
                    bgcolor: "#f1f5f9",
                    color: "#475569",
                    fontSize: 11,
                  }}
                />
              )}

              {review.ride.status && (
                <Chip
                  icon={<CheckCircle2 size={14} />}
                  label={review.ride.status}
                  size="small"
                  sx={{
                    bgcolor: "#dcfce7",
                    color: "#15803d",
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: "capitalize",
                  }}
                />
              )}
            </Stack>
          )}
        </Box>
      </Stack>

      {/* Passenger Comment */}
      {review.comment && (
        <Box
          sx={{
            mt: 2,
            p: 1.5,
            bgcolor: "#f8fafc",
            borderRadius: 2,
          }}
        >
          <Typography
            color="#475569"
            sx={{ lineHeight: 1.7, fontSize: 13.5 }}
          >
            "{review.comment}"
          </Typography>
        </Box>
      )}

      {/* Journey Details */}
      <Box
        sx={{
          mt: 2,
          p: 2,
          borderRadius: 2.5,
          bgcolor: "#f8fafc",
          border: "1px solid #f1f5f9",
        }}
      >
        {/* Pickup */}
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "flex-start" }}
        >
          <Box
            sx={{
              width: 32,
              height: 32,
              flexShrink: 0,
              display: "grid",
              placeItems: "center",
              bgcolor: "#dcfce7",
              color: "#059669",
              borderRadius: 2,
            }}
          >
            <MapPin size={17} />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              color="#059669"
              sx={{
                letterSpacing: 1,
                fontSize: 10,
                fontWeight: 800,
              }}
            >
              PICKUP
            </Typography>

            <Typography
              color="#334155"
              sx={{
                overflowWrap: "anywhere",
                fontSize: 13,
                fontWeight: 600,
                lineHeight: 1.6,
              }}
            >
              {review.pickup?.address || "Pickup unavailable"}
            </Typography>
          </Box>
        </Stack>

        {/* Route Connector */}
        <Box
          sx={{
            ml: "15px",
            height: 22,
            borderLeft: "2px dashed #cbd5e1",
            my: 0.5,
          }}
        />

        {/* Drop */}
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "flex-start" }}
        >
          <Box
            sx={{
              width: 32,
              height: 32,
              flexShrink: 0,
              display: "grid",
              placeItems: "center",
              bgcolor: "#ffe4e6",
              color: "#e11d48",
              borderRadius: 2,
            }}
          >
            <MapPinCheck size={17} />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: 10,
                fontWeight: 800,
                color: "#e11d48",
                letterSpacing: 1,
              }}
            >
              DROP
            </Typography>

            <Typography
              sx={{
                overflowWrap: "anywhere",
                fontSize: 13,
                fontWeight: 600,
                color: "#334155",
                lineHeight: 1.6,
              }}
            >
              {review.drop?.address || "Drop unavailable"}
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
};

export default ReviewCard;