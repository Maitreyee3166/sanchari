
import { useMemo, useState } from "react";

import {
  Avatar,
  Box,
  Chip,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  Search,
  Star,
  MessageSquare,
  Eye,
  EyeOff,
  Trash2,
  Star as StarIcon,
  ThumbsUp,
} from "lucide-react";

interface Review {
  id: number;
  user: string;
  driver: string;
  rating: number;
  comment: string;
  date: string;
  status: "Published" | "Hidden";
}

const initialReviews: Review[] = [
  {
    id: 1,
    user: "Rahul Sharma",
    driver: "Amit Roy",
    rating: 5,
    comment: "Excellent experience! The driver was polite and arrived on time.",
    date: "18 Nov 2026",
    status: "Published",
  },
  {
    id: 2,
    user: "Priya Das",
    driver: "Sourav Das",
    rating: 4,
    comment: "The journey was comfortable. Overall a good experience.",
    date: "17 Nov 2026",
    status: "Published",
  },
  {
    id: 3,
    user: "Ananya Sen",
    driver: "Rahul Sharma",
    rating: 3,
    comment: "The ride was okay, but pickup was slightly delayed.",
    date: "16 Nov 2026",
    status: "Hidden",
  },
  {
    id: 4,
    user: "Arjun Singh",
    driver: "Vikash Kumar",
    rating: 5,
    comment: "Very friendly driver. Highly recommended!",
    date: "15 Nov 2026",
    status: "Published",
  },
  {
    id: 5,
    user: "Sneha Paul",
    driver: "Amit Roy",
    rating: 2,
    comment: "The driver was late and communication could be better.",
    date: "14 Nov 2026",
    status: "Published",
  },
  {
    id: 6,
    user: "Moumita Roy",
    driver: "Sourav Das",
    rating: 4,
    comment: "Smooth ride and a helpful driver.",
    date: "13 Nov 2026",
    status: "Published",
  },
  {
    id: 7,
    user: "Rohan Dey",
    driver: "Rahul Sharma",
    rating: 1,
    comment: "Poor experience. The pickup location was confusing.",
    date: "12 Nov 2026",
    status: "Hidden",
  },
];

const Reviews = () => {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      : 0;

  const publishedCount = reviews.filter(
    (review) => review.status === "Published"
  ).length;

  const fiveStarCount = reviews.filter(
    (review) => review.rating === 5
  ).length;

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const matchesSearch =
        review.user.toLowerCase().includes(search.toLowerCase()) ||
        review.driver.toLowerCase().includes(search.toLowerCase()) ||
        review.comment.toLowerCase().includes(search.toLowerCase());

      const matchesRating =
        ratingFilter === "All" ||
        review.rating === Number(ratingFilter);

      const matchesStatus =
        statusFilter === "All" || review.status === statusFilter;

      return matchesSearch && matchesRating && matchesStatus;
    });
  }, [reviews, search, ratingFilter, statusFilter]);

  const handleDelete = (id: number) => {
    setReviews((prev) => prev.filter((review) => review.id !== id));
  };

  const handleToggleStatus = (id: number) => {
    setReviews((prev) =>
      prev.map((review) =>
        review.id === id
          ? {
              ...review,
              status:
                review.status === "Published" ? "Hidden" : "Published",
            }
          : review
      )
    );
  };

  const stats = [
    {
      title: "Total Reviews",
      value: reviews.length,
      icon: <MessageSquare size={22} />,
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      title: "Average Rating",
      value: `${averageRating.toFixed(1)} / 5`,
      icon: <Star size={22} />,
      color: "#d97706",
      bg: "#fffbeb",
    },
    {
      title: "Published Reviews",
      value: publishedCount,
      icon: <ThumbsUp size={22} />,
      color: "#059669",
      bg: "#ecfdf5",
    },
    {
      title: "5-Star Reviews",
      value: fiveStarCount,
      icon: <StarIcon size={22} />,
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
  ];

  const renderStars = (rating: number) => (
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

  return (
    <Box sx={{ p: { md: 3 }, bgcolor: "#f8fafc", minHeight: "100vh", mt: "45px" }}>
      {/* Header */}
      {/* <Box>
        <Typography variant="h4" color="#0f172a">
          Reviews Management
        </Typography>
        <Typography color="text.secondary">
          Monitor user feedback and manage ride reviews.
        </Typography>
      </Box> */}

      {/* Statistics */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2.5,
          mb: 4,
        }}
      >
        {stats.map((stat) => (
          <Paper
            key={stat.title}
            elevation={0}
            sx={{
              p: 2.5,
              border: "1px solid #e2e8f0",
              borderRadius: 3,
            }}
          >
            <Stack direction="row" sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
              <Box>
                <Typography color="text.secondary">
                  {stat.title}
                </Typography>
                <Typography variant="h4">
                  {stat.value}
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: stat.bg,
                  color: stat.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {stat.icon}
              </Box>
            </Stack>
          </Paper>
        ))}
      </Box>

      {/* Rating Overview */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 4,
          border: "1px solid #e2e8f0",
          borderRadius: 3,
        }}
      >
        <Typography variant="h6" >
          Rating Overview
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={4}
          sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
        >
          <Box>
            <Typography variant="h3">
              {averageRating.toFixed(1)}
            </Typography>
            {renderStars(Math.round(averageRating))}
            <Typography color="text.secondary" >
              Based on {reviews.length} reviews
            </Typography>
          </Box>

          <Box>
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = reviews.filter(
                (review) => review.rating === rating
              ).length;

              const percentage =
                reviews.length > 0 ? (count / reviews.length) * 100 : 0;

              return (
                <Stack
                  key={rating}
                  direction="row"
                  spacing={1.5}
                  sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
                >
                  <Typography>
                    {rating}
                  </Typography>
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />

                  <Box
                    sx={{
                      flex: 1,
                      height: 9,
                      bgcolor: "#f1f5f9",
                      borderRadius: 5,
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      sx={{
                        width: `${percentage}%`,
                        height: "100%",
                        bgcolor: "#f59e0b",
                        borderRadius: 5,
                      }}
                    />
                  </Box>

                  <Typography
                   
                    color="text.secondary"
                    
                   sx={{
                display: "flex",
             
                alignItems: "right",
              }}
                  >
                    {count}
                  </Typography>
                </Stack>
              );
            })}
          </Box>
        </Stack>
      </Paper>

      {/* Reviews Table */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #e2e8f0",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            p: 2.5,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h6">
              All Reviews
            </Typography>
            <Typography color="text.secondary" >
              View and manage customer feedback.
            </Typography>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <TextField
              size="small"
              placeholder="Search reviews..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              sx={{ minWidth: { sm: 220 } }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Select
              size="small"
              value={ratingFilter}
              onChange={(e) => {
                setRatingFilter(e.target.value);
                setPage(0);
              }}
              sx={{ minWidth: 130 }}
            >
              <MenuItem value="All">All Ratings</MenuItem>
              {[5, 4, 3, 2, 1].map((rating) => (
                <MenuItem key={rating} value={String(rating)}>
                  {rating} Stars
                </MenuItem>
              ))}
            </Select>

            <Select
              size="small"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(0);
              }}
              sx={{ minWidth: 130 }}
            >
              <MenuItem value="All">All Status</MenuItem>
              <MenuItem value="Published">Published</MenuItem>
              <MenuItem value="Hidden">Hidden</MenuItem>
            </Select>
          </Stack>
        </Box>

        <TableContainer>
          <Table sx={{ minWidth: 950 }}>
            <TableHead sx={{ bgcolor: "#f8fafc" }}>
              <TableRow>
                {[
                  "User",
                  "Driver",
                  "Rating",
                  "Review",
                  "Date",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <TableCell key={heading} sx={{ fontWeight: 700 }}>
                    {heading}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredReviews
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((review) => (
                  <TableRow key={review.id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1.2} sx={{
                display: "flex",
                
                alignItems: "center",
              }}>
                        <Avatar
                          sx={{
                            bgcolor: "#d1fae5",
                            color: "#047857",
                            width: 35,
                            height: 35,
                            fontSize: 14,
                          }}
                        >
                          {review.user.charAt(0)}
                        </Avatar>
                        <Typography >
                          {review.user}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Typography>
                        {review.driver}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      {renderStars(review.rating)}
                    </TableCell>

                    <TableCell sx={{ maxWidth: 280 }}>
                      <Typography
                        
                        color="text.secondary"
                        sx={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                        }}
                      >
                        {review.comment}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography >
                        {review.date}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={review.status}
                        size="small"
                        color={
                          review.status === "Published"
                            ? "success"
                            : "default"
                        }
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={0.5}>
                        <Tooltip
                          title={
                            review.status === "Published"
                              ? "Hide Review"
                              : "Publish Review"
                          }
                        >
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => handleToggleStatus(review.id)}
                          >
                            {review.status === "Published" ? (
                              <EyeOff size={17} />
                            ) : (
                              <Eye size={17} />
                            )}
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete Review">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDelete(review.id)}
                          >
                            <Trash2 size={17} />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}

              {filteredReviews.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                    <Typography color="text.secondary">
                      No reviews found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filteredReviews.length}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={(_, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25]}
        />
      </Paper>
    </Box>
  );
};

export default Reviews;
