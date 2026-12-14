const Review = require("../../models/Review");
const Booking = require("../../models/Booking");
const mongoose = require("mongoose");

class ReviewController {
  async getAllReviews(req, res) {
    try {
      const {
        page = 1,
        limit = 5,
        search = "",
        rating = "all",
        reviewerRole = "all",
      } = req.query;

      const pageNumber = Math.max(1, parseInt(page, 10) || 1);
      const limitNumber = Math.min(100, Math.max(1, parseInt(limit, 10) || 5));

      // Validate filters
      if (rating !== "all" && ![1, 2, 3, 4, 5].includes(Number(rating))) {
        return res.status(400).json({
          success: false,
          message: "Invalid rating filter",
        });
      }

      if (!["all", "user", "driver"].includes(reviewerRole)) {
        return res.status(400).json({
          success: false,
          message: "Invalid reviewer role",
        });
      }

      const matchStage = {};

      if (rating !== "all") {
        matchStage.rating = Number(rating);
      }

      if (reviewerRole !== "all") {
        matchStage.reviewerRole = reviewerRole;
      }

      const searchText = search.trim();

      const pipeline = [
        // Filter by rating and reviewer role
        {
          $match: matchStage,
        },

        // Reviewer details
        {
          $lookup: {
            from: "users",
            localField: "reviewerId",
            foreignField: "_id",
            as: "reviewer",
          },
        },
        {
          $unwind: {
            path: "$reviewer",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Reviewee details
        {
          $lookup: {
            from: "users",
            localField: "revieweeId",
            foreignField: "_id",
            as: "reviewee",
          },
        },
        {
          $unwind: {
            path: "$reviewee",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Booking details
        {
          $lookup: {
            from: "bookings",
            localField: "bookingId",
            foreignField: "_id",
            as: "booking",
          },
        },
        {
          $unwind: {
            path: "$booking",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Ride details
        {
          $lookup: {
            from: "rides",
            localField: "booking.rideId",
            foreignField: "_id",
            as: "ride",
          },
        },
        {
          $unwind: {
            path: "$ride",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Search by reviewer, reviewee or comment
        ...(searchText
          ? [
              {
                $match: {
                  $or: [
                    {
                      "reviewer.name": {
                        $regex: searchText,
                        $options: "i",
                      },
                    },
                    {
                      "reviewee.name": {
                        $regex: searchText,
                        $options: "i",
                      },
                    },
                    {
                      comment: {
                        $regex: searchText,
                        $options: "i",
                      },
                    },
                  ],
                },
              },
            ]
          : []),

        // Calculate reviewer and reviewee roles
        {
          $addFields: {
            revieweeRole: {
              $cond: [{ $eq: ["$reviewerRole", "user"] }, "driver", "user"],
            },
          },
        },

        // Response structure
        {
          $project: {
            _id: 1,
            rating: 1,
            comment: 1,
            tags: { $ifNull: ["$tags", []] },
            reviewerRole: 1,
            revieweeRole: 1,
            createdAt: 1,

            reviewer: {
              _id: "$reviewer._id",
              name: "$reviewer.name",
              email: "$reviewer.email",
              image: "$reviewer.image",
              role: "$reviewerRole",
            },

            reviewee: {
              _id: "$reviewee._id",
              name: "$reviewee.name",
              email: "$reviewee.email",
              image: "$reviewee.image",
              role: "$revieweeRole",
            },

            booking: {
              $cond: [
                { $ifNull: ["$booking._id", false] },
                {
                  _id: "$booking._id",
                  rideId: "$booking.rideId",
                  seatsBooked: "$booking.seatsBooked",
                  fare: "$booking.fare",
                  bookingStatus: "$booking.bookingStatus",
                },
                null,
              ],
            },

            ride: {
              $cond: [
                { $ifNull: ["$ride._id", false] },
                {
                  _id: "$ride._id",
                  pickupLocation: "$ride.pickupLocation",
                  dropLocation: "$ride.dropLocation",
                  departureTime: "$ride.departureTime",
                  status: "$ride.status",
                },
                null,
              ],
            },
          },
        },

        // Latest reviews first
        {
          $sort: {
            createdAt: -1,
          },
        },

        // Statistics and pagination
        {
          $facet: {
            stats: [
              {
                $group: {
                  _id: null,
                  totalReviews: { $sum: 1 },
                  averageRating: { $avg: "$rating" },
                  positiveReviews: {
                    $sum: {
                      $cond: [{ $gte: ["$rating", 4] }, 1, 0],
                    },
                  },
                  oneStar: {
                    $sum: {
                      $cond: [{ $eq: ["$rating", 1] }, 1, 0],
                    },
                  },
                  twoStar: {
                    $sum: {
                      $cond: [{ $eq: ["$rating", 2] }, 1, 0],
                    },
                  },
                  threeStar: {
                    $sum: {
                      $cond: [{ $eq: ["$rating", 3] }, 1, 0],
                    },
                  },
                  fourStar: {
                    $sum: {
                      $cond: [{ $eq: ["$rating", 4] }, 1, 0],
                    },
                  },
                  fiveStar: {
                    $sum: {
                      $cond: [{ $eq: ["$rating", 5] }, 1, 0],
                    },
                  },
                },
              },
              {
                $project: {
                  _id: 0,
                  totalReviews: 1,
                  averageRating: {
                    $round: ["$averageRating", 1],
                  },
                  positiveReviews: 1,
                  ratingBreakdown: {
                    1: "$oneStar",
                    2: "$twoStar",
                    3: "$threeStar",
                    4: "$fourStar",
                    5: "$fiveStar",
                  },
                },
              },
            ],

            reviews: [
              {
                $skip: (pageNumber - 1) * limitNumber,
              },
              {
                $limit: limitNumber,
              },
            ],

            totalCount: [
              {
                $count: "totalReviews",
              },
            ],
          },
        },
      ];

      const [result] = await Review.aggregate(pipeline);

      const stats = result.stats[0] || {
        totalReviews: 0,
        averageRating: 0,
        positiveReviews: 0,
        ratingBreakdown: {
          1: 0,
          2: 0,
          3: 0,
          4: 0,
          5: 0,
        },
      };

      const totalReviews = result.totalCount[0]?.totalReviews || 0;

      const totalPages = Math.ceil(totalReviews / limitNumber);

      return res.status(200).json({
        success: true,
        message: "Reviews fetched successfully",

        stats,

        pagination: {
          currentPage: pageNumber,
          totalPages,
          totalReviews,
          limit: limitNumber,
          hasNextPage: pageNumber < totalPages,
          hasPrevPage: pageNumber > 1,
        },

        reviews: result.reviews,
      });
    } catch (error) {
      console.error("Get admin reviews error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to fetch reviews",
        error: error.message,
      });
    }
  }
}

module.exports = new ReviewController();
