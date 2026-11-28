
import { useMemo, useState } from "react";
import {
  Avatar,
  Box,
  Card,
  Chip,
  Divider,
  InputAdornment,
  MenuItem,
  Rating,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  Search,
  Star,
  StarCheck,
  MessageSquareText,
  ThumbsUp,
} from "lucide-react";

interface Review {
  id: number;
  passenger: string;
  initials: string;
  rating: number;
  comment: string;
  date: string;
  rideId: string;
  route: string;
}

const reviews: Review[] = [
  {
    id: 1,
    passenger: "Priya Das",
    initials: "PD",
    rating: 5,
    comment:
      "Very polite and professional driver. The ride was comfortable and the driver arrived right on time.",
    date: "19 Nov 2026",
    rideId: "RIDE-1024",
    route: "Salt Lake → Park Street",
  },
  {
    id: 2,
    passenger: "Amit Roy",
    initials: "AR",
    rating: 5,
    comment:
      "Excellent experience! Safe driving and very friendly behaviour. Highly recommended.",
    date: "18 Nov 2026",
    rideId: "RIDE-1021",
    route: "Howrah → Esplanade",
  },
  {
    id: 3,
    passenger: "Sneha Paul",
    initials: "SP",
    rating: 4,
    comment:
      "Overall a good ride. The driver was helpful and the vehicle was clean.",
    date: "17 Nov 2026",
    rideId: "RIDE-1018",
    route: "New Town → Sector V",
  },
  {
    id: 4,
    passenger: "Rahul Sen",
    initials: "RS",
    rating: 3,
    comment:
      "The ride was fine, but pickup was slightly delayed.",
    date: "16 Nov 2026",
    rideId: "RIDE-1015",
    route: "Garia → Jadavpur",
  },
  {
    id: 5,
    passenger: "Ananya Roy",
    initials: "AR",
    rating: 5,
    comment:
      "Great experience. Smooth driving, punctual pickup and a very comfortable journey.",
    date: "15 Nov 2026",
    rideId: "RIDE-1012",
    route: "Dum Dum → Sealdah",
  },
  {
    id: 6,
    passenger: "Moumita Roy",
    initials: "MR",
    rating: 4,
    comment:
      "Good communication and a safe journey. Would definitely travel again.",
    date: "14 Nov 2026",
    rideId: "RIDE-1009",
    route: "Behala → Alipore",
  },
];

const ratingBreakdown = [
  { stars: 5, count: 3, percentage: 50 },
  { stars: 4, count: 2, percentage: 33 },
  { stars: 3, count: 1, percentage: 17 },
  { stars: 2, count: 0, percentage: 0 },
  { stars: 1, count: 0, percentage: 0 },
];

const Reviews = () => {
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");

  const averageRating =
    reviews.reduce((total, review) => total + review.rating, 0) /
    reviews.length;

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const matchesSearch =
        review.passenger.toLowerCase().includes(search.toLowerCase()) ||
        review.comment.toLowerCase().includes(search.toLowerCase()) ||
        review.rideId.toLowerCase().includes(search.toLowerCase());

      const matchesRating =
        ratingFilter === "all" ||
        review.rating === Number(ratingFilter);

      return matchesSearch && matchesRating;
    });
  }, [search, ratingFilter]);

  const positiveReviews = reviews.filter(
    (review) => review.rating >= 4
  ).length;

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, bgcolor: "#f8fafc", minHeight: "100vh", mt: "45px" }}>
      {/* Header */}
      {/* <Box sx={{ mb: 4 }}>
        <Typography
          sx={{ fontSize: { xs: 24, md: 28 }, fontWeight: 800, color: "#0f172a" }}
        >
          My Reviews
        </Typography>
        <Typography sx={{ color: "#64748b", mt: 0.5, fontSize: 14 }}>
          See what passengers say about your rides and track your performance.
        </Typography>
      </Box> */}

      {/* Statistics */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <Card sx={{ p: 2.5, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a" }}>
          <Stack direction="row" sx={{ justifyContent:"space-between", alignItems:"center"}}>
            <Box>
              <Typography sx={{ color: "#64748b", fontSize: 13 }}>
                Average Rating
              </Typography>
              <Typography sx={{ fontSize: 30, fontWeight: 800, color: "#0f172a" }}>
                {averageRating.toFixed(1)}
                <Typography component="span" sx={{ color: "#94a3b8", fontSize: 14 }}>
                  {" "}/ 5
                </Typography>
              </Typography>
              <Rating value={averageRating} precision={0.1} readOnly size="small" />
            </Box>
            <Box sx={{ bgcolor: "#fef3c7", p: 1.5, borderRadius: 2 }}>
              <Star size={25} color="#d97706" fill="#fbbf24" />
            </Box>
          </Stack>
        </Card>

        <Card sx={{ p: 2.5, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a" }}>
          <Stack direction="row" sx={{ justifyContent:"space-between", alignItems:"center"}}>
            <Box>
              <Typography sx={{ color: "#64748b", fontSize: 13 }}>
                Total Reviews
              </Typography>
              <Typography sx={{ fontSize: 30, fontWeight: 800, color: "#0f172a" }}>
                {reviews.length}
              </Typography>
              <Typography sx={{ color: "#64748b", fontSize: 12 }}>
                Passenger feedback received
              </Typography>
            </Box>
            <Box sx={{ bgcolor: "#dbeafe", p: 1.5, borderRadius: 2 }}>
              <MessageSquareText size={25} color="#2563eb" />
            </Box>
          </Stack>
        </Card>

        <Card sx={{ p: 2.5, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a" }}>
          <Stack direction="row" sx={{ justifyContent:"space-between", alignItems:"center"}}>
            <Box>
              <Typography sx={{ color: "#64748b", fontSize: 13 }}>
                Positive Reviews
              </Typography>
              <Typography sx={{ fontSize: 30, fontWeight: 800, color: "#0f172a" }}>
                {Math.round((positiveReviews / reviews.length) * 100)}%
              </Typography>
              <Typography sx={{ color: "#16a34a", fontSize: 12 }}>
                {positiveReviews} reviews rated 4 stars or above
              </Typography>
            </Box>
            <Box sx={{ bgcolor: "#dcfce7", p: 1.5, borderRadius: 2 }}>
              <ThumbsUp size={25} color="#16a34a" />
            </Box>
          </Stack>
        </Card>
      </Box>

      {/* Rating Overview */}
      <Card sx={{ p: 3, borderRadius: 3, mb: 3, boxShadow: "0 2px 12px #0f17200a" }}>
        <Typography sx={{ fontSize: 17, fontWeight: 700, mb: 2, color: "#0f172a" }}>
          Rating Overview
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "220px 1fr" },
            gap: 4,
            alignItems: "center",
          }}
        >
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: 48, fontWeight: 800, color: "#0f172a" }}>
              {averageRating.toFixed(1)}
            </Typography>
            <Rating value={averageRating} precision={0.1} readOnly />
            <Typography sx={{ color: "#64748b", fontSize: 13, mt: 1 }}>
              Based on {reviews.length} reviews
            </Typography>
          </Box>

          <Box>
            {ratingBreakdown.map((item) => (
              <Stack
                key={item.stars}
                direction="row"
                sx={{ alignItems:"center", mb: 1}}
                spacing={1.5}
                
              >
                <Typography sx={{ width: 35, fontSize: 13, color: "#475569" }}>
                  {item.stars} ★
                </Typography>
                <Box
                  sx={{
                    flex: 1,
                    height: 9,
                    bgcolor: "#e2e8f0",
                    borderRadius: 5,
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: `${item.percentage}%`,
                      height: "100%",
                      bgcolor: "#f59e0b",
                      borderRadius: 5,
                    }}
                  />
                </Box>
                <Typography sx={{ width: 25, fontSize: 12, color: "#64748b" }}>
                  {item.count}
                </Typography>
              </Stack>
            ))}
          </Box>
        </Box>
      </Card>

      {/* Reviews List */}
      <Card sx={{ p: 3, borderRadius: 3, boxShadow: "0 2px 12px #0f17200a" }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{ justifyContent:"space-between", alignItems:"center", mb: 3}}
          spacing={2}
         
        >
          <Box>
            <Typography sx={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>
              Passenger Feedback
            </Typography>
            <Typography sx={{ color: "#64748b", fontSize: 13 }}>
              Reviews from your completed rides
            </Typography>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <TextField
              size="small"
              placeholder="Search reviews..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ minWidth: { sm: 220 } }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} color="#94a3b8" />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              select
              size="small"
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              sx={{ minWidth: 140 }}
            >
              <MenuItem value="all">All Ratings</MenuItem>
              <MenuItem value="5">5 Stars</MenuItem>
              <MenuItem value="4">4 Stars</MenuItem>
              <MenuItem value="3">3 Stars</MenuItem>
              <MenuItem value="2">2 Stars</MenuItem>
              <MenuItem value="1">1 Star</MenuItem>
            </TextField>
          </Stack>
        </Stack>

        <Divider sx={{ mb: 2 }} />

        {filteredReviews.length > 0 ? (
          <Stack spacing={2}>
            {filteredReviews.map((review) => (
              <Box key={review.id}>
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{alignItems:"flex-start"}}
                >
                  <Avatar
                    sx={{
                      bgcolor: "#d1fae5",
                      color: "#047857",
                      fontWeight: 700,
                    }}
                  >
                    {review.initials}
                  </Avatar>

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      sx={{ justifyContent:"space-between", alignItems:"center"}}
                      spacing={1}
                    >
                      <Box>
                        <Typography sx={{ fontWeight: 700, color: "#0f172a" }}>
                          {review.passenger}
                        </Typography>
                        <Rating value={review.rating} readOnly size="small" />
                      </Box>

                      <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
                        {review.date}
                      </Typography>
                    </Stack>

                    <Typography
                      sx={{
                        color: "#475569",
                        fontSize: 14,
                        lineHeight: 1.7,
                        mt: 1,
                      }}
                    >
                      {review.comment}
                    </Typography>

                    <Stack
                      direction="row"
                    //   flexWrap="wrap"
                    //   gap={1}
                      sx={{ mt: 1.5 }}
                    >
                      <Chip
                        label={review.rideId}
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: 11, borderColor: "#e2e8f0" }}
                      />
                      <Chip
                        label={review.route}
                        size="small"
                        sx={{
                          bgcolor: "#f1f5f9",
                          color: "#475569",
                          fontSize: 11,
                        }}
                      />
                    </Stack>
                  </Box>
                </Stack>

                <Divider sx={{ mt: 2 }} />
              </Box>
            ))}
          </Stack>
        ) : (
          <Box sx={{ textAlign: "center", py: 6 }}>
            <MessageSquareText size={35} color="#94a3b8" />
            <Typography sx={{ fontWeight: 700, mt: 1, color: "#334155" }}>
              No reviews found
            </Typography>
            <Typography sx={{ fontSize: 13, color: "#94a3b8", mt: 0.5 }}>
              Try changing your search or rating filter.
            </Typography>
          </Box>
        )}
      </Card>
    </Box>
  );
};

export default Reviews;
