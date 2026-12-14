const Review = require("../../models/Review");
const Booking = require("../../models/Booking");
const mongoose = require("mongoose");

class ReviewController {
  // Submit Review

  async createReview(req, res) {
    try {
      const { bookingId, rating, comment, tags } = req.body;

      const reviewerId = req.user.id;
      const reviewerRole = req.user.role;

      // 1. Validate required fields
      if (!bookingId || rating === undefined || rating === null) {
        return res.status(400).json({
          success: false,
          message: "Booking ID and rating are required",
        });
      }

      if (!mongoose.Types.ObjectId.isValid(bookingId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking ID",
        });
      }

      if (
        !Number.isInteger(Number(rating)) ||
        Number(rating) < 1 ||
        Number(rating) > 5
      ) {
        return res.status(400).json({
          success: false,
          message: "Rating must be between 1 and 5",
        });
      }

      // 2. Validate reviewer role
      if (!["user", "driver"].includes(reviewerRole)) {
        return res.status(403).json({
          success: false,
          message: "Invalid reviewer role",
        });
      }

      // 3. Get booking and driver details using aggregation
      const booking = await Booking.aggregate([
        {
          $match: {
            _id: new mongoose.Types.ObjectId(bookingId),
          },
        },
        {
          $lookup: {
            from: "rides",
            localField: "rideId",
            foreignField: "_id",
            as: "rideDetails",
          },
        },
        {
          $unwind: "$rideDetails",
        },
        {
          $project: {
            passengerId: 1,
            driverId: "$rideDetails.driverId",
            bookingStatus: 1,
            paymentStatus: 1,
          },
        },
      ]);

      if (!booking.length) {
        return res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }

      const bookingData = booking[0];

      // 4. Check booking completion and payment
      if (
        bookingData.bookingStatus !== "completed" ||
        bookingData.paymentStatus !== "paid"
      ) {
        return res.status(400).json({
          success: false,
          message: "Only completed and paid bookings can be reviewed",
        });
      }

      // 5. Determine reviewer and reviewee
      let revieweeId;

      if (reviewerRole === "user") {
        // Passenger reviewing driver
        if (bookingData.passengerId.toString() !== reviewerId.toString()) {
          return res.status(403).json({
            success: false,
            message: "You are not the passenger of this booking",
          });
        }

        revieweeId = bookingData.driverId;
      } else if (reviewerRole === "driver") {
        // Driver reviewing passenger
        if (bookingData.driverId.toString() !== reviewerId.toString()) {
          return res.status(403).json({
            success: false,
            message: "You are not the driver of this booking",
          });
        }

        revieweeId = bookingData.passengerId;
      }

      // 6. Check whether this user already reviewed this booking
      const existingReview = await Review.findOne({
        bookingId: new mongoose.Types.ObjectId(bookingId),
        reviewerId,
      });

      if (existingReview) {
        return res.status(409).json({
          success: false,
          message: "You have already reviewed this booking",
        });
      }

      // 7. Create review
      const review = await Review.create({
        bookingId,
        reviewerId,
        revieweeId,
        reviewerRole,
        rating: Number(rating),
        comment: comment?.trim() || "",
        tags: Array.isArray(tags) ? tags : [],
      });

      // 8. Send response
      return res.status(201).json({
        success: true,
        message: "Review submitted successfully",
        data: review,
      });
    } catch (error) {
      console.error("Create Review Error:", error);

      if (error.code === 11000) {
        return res.status(409).json({
          success: false,
          message: "You have already reviewed this booking",
        });
      }

      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
}

module.exports = new ReviewController();
