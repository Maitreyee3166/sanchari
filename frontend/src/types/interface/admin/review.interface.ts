
export interface ReviewUserCellProps {
  image?: string;
  name?: string;
  role: "Passenger" | "Driver";
}

export interface ReviewStarsProps {
  rating: number;
}

export interface ReviewsTableRowProps {
  review: any;
}


export interface AdminReviewPerson {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: "user" | "driver";
}

export interface AdminReview {
  _id: string;
  reviewer: AdminReviewPerson;
  reviewee: AdminReviewPerson;
  reviewerRole: "user" | "driver";
  revieweeRole: "user" | "driver";
  rating: number;
  comment: string;
  tags: string[];
  booking: {
    _id: string;
    rideId?: string;
    seatsBooked?: number;
    fare?: number;
    bookingStatus?: string;
  } | null;
  ride: {
    _id: string;
    pickupLocation?: {
      address: string;
    };
    dropLocation?: {
      address: string;
    };
    departureTime?: string;
    status?: string;
  } | null;
  createdAt: string;
}

export interface AdminReviewStats {
  totalReviews: number;
  averageRating: number;
  positiveReviews: number;
  ratingBreakdown: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

export interface AdminReviewPagination {
  currentPage: number;
  totalPages: number;
  totalReviews: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface AdminReviewsResponse {
  success: boolean;
  message: string;
  stats: AdminReviewStats;
  pagination: AdminReviewPagination;
  reviews: AdminReview[];
}

export interface AdminReviewParams {
  page: number;
  limit: number;
  search: string;
  rating: string;
}