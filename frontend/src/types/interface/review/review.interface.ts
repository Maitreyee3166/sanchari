import type { AdminReview, AdminReviewPagination, AdminReviewStats } from "../admin/review.interface";

export interface createReviewPayload {
    
  bookingId: string,
  rating: number,
  comment?: string;
  tags?: string[];

}

export interface Review {
  _id: string;
  bookingId: string;
  reviewerId: string;
  revieweeId: string;
  reviewerRole: "user" | "driver";
  rating: number;
  comment?: string;
  tags?: string[];
}

export interface DriverReviewPassenger {
  _id: string;
  name: string;
  profileImage?: string;
}

export interface RideRequestLocation {
  address: string;
  coordinates: [number, number];
  type: "Point";
}

export interface ReviewRide {
  _id: string;
  driverId: string;
  departureTime: string;
  status: "scheduled" | "ongoing" | "completed" | "cancelled";
  totalSeats: number;
  availableSeats: number;
}

export interface DriverReview {
  _id: string;
  reviewerId: DriverReviewPassenger;
  rating: number;
  comment?: string;
  createdAt: string;
  rideId?: string;
  route?: string;
  bookingId: string;

  ride?: ReviewRide | null;
  pickup?: RideRequestLocation | null;
  drop?: RideRequestLocation | null;

}

export interface RatingBreakdown {
  stars: number;
  count: number;
  percentage: number;
}

export interface DriverReviewStats {
  averageRating: number;
  totalReviews: number;
  positiveReviews: number;
  positivePercentage: number;
  ratingBreakdown: RatingBreakdown[];
}

export interface GetDriverReviewsResponse {
  success: boolean;
  message: string;
  stats: DriverReviewStats;
  data: DriverReview[];
}

export interface ReviewState {
  // Driver dashboard reviews
  reviews: DriverReview[];

  averageRating: number;
  totalReviews: number;
  positiveReviews: number;
  positivePercentage: number;
  ratingBreakdown: RatingBreakdown[];

  // Review dialog
  bookingId: string | null;
  rating: number;
  comment: string;
  isOpen: boolean;

  // Create review status
  isLoading: boolean;
  isError: string | null;
  isSuccess: boolean;

  // Fetch reviews status
  isFetchingReviews: boolean;
  fetchReviewsError: string | null;

  // Search and filter
  search: string;
  ratingFilter: string;

  adminReviews: AdminReview[];
adminReviewStats: AdminReviewStats;
adminReviewPagination: AdminReviewPagination;

adminReviewSearch: string;
adminReviewRatingFilter: string;
adminReviewPage: number;
adminReviewRowsPerPage: number;

isFetchingAdminReviews: boolean;
adminReviewsError: string | null;
}