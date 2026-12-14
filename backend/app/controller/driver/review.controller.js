const Review = require("../../models/Review");
const mongoose = require("mongoose");

class ReviewController {
 
async getDriverReviews(req, res) {
  try {
    const { driverId } = req.params;

    // 1. Validate driver ID
    if (!mongoose.Types.ObjectId.isValid(driverId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid driver ID",
      });
    }

    // 2. Fetch reviews with passenger, booking and ride details
    const reviews = await Review.aggregate([
      {
        $match: {
          revieweeId: new mongoose.Types.ObjectId(driverId),
          reviewerRole: "user",
        },
      },

      // Passenger details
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

      // Final response format
      {
        $project: {
          _id: 1,
          bookingId: 1,
          revieweeId: 1,
          reviewerRole: 1,
          rating: 1,
          comment: 1,
          tags: 1,
          createdAt: 1,
          updatedAt: 1,

          // Passenger details
          reviewerId: {
            _id: "$reviewer._id",
            name: "$reviewer.name",
            profileImage: "$reviewer.profileImage",
          },

          // Complete ride details
          ride: {
            _id: "$ride._id",
            driverId: "$ride.driverId",
            departureTime: "$ride.departureTime",
            status: "$ride.status",
            totalSeats: "$ride.totalSeats",
            availableSeats: "$ride.availableSeats",
          },

          // Pickup location
          pickup: "$ride.pickupLocation",

          // Drop location
          drop: "$ride.dropLocation",
        },
      },

      // Latest reviews first
      {
        $sort: {
          createdAt: -1,
        },
      },
    ]);

    // 3. Calculate review statistics
    const totalReviews = reviews.length;

    const ratingSum = reviews.reduce(
      (sum, review) => sum + (review.rating || 0),
      0
    );

    const averageRating = totalReviews
      ? Number((ratingSum / totalReviews).toFixed(1))
      : 0;

    const positiveReviews = reviews.filter(
      (review) => review.rating >= 4
    ).length;

    // 4. Rating breakdown
    const ratingBreakdown = [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter(
        (review) => review.rating === stars
      ).length;

      return {
        stars,
        count,
        percentage: totalReviews
          ? Math.round((count / totalReviews) * 100)
          : 0,
      };
    });

    // 5. Send response
    return res.status(200).json({
      success: true,
      message: "Driver reviews fetched successfully",

      stats: {
        totalReviews,
        averageRating,
        positiveReviews,
        positivePercentage: totalReviews
          ? Math.round((positiveReviews / totalReviews) * 100)
          : 0,
        ratingBreakdown,
      },

      data: reviews,
    });
  } catch (error) {
    console.error("Get Driver Reviews Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch reviews",
    });
  }
}

}

module.exports = new ReviewController();
