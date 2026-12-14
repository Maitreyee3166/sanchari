const express = require("express");

const reviewController = require("../../controller/admin/review.controller");
const authChek = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");

const router = express.Router();


/**
 * @swagger
 * /admin/review/all:
 *   get:
 *     summary: Get all reviews
 *     description: Fetch all passenger and driver reviews with reviewer, reviewee, booking and ride details, statistics, search, filters and pagination.
 *     tags: [Admin Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 5
 *         description: Number of reviews per page
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by reviewer name, reviewee name or comment
 *       - in: query
 *         name: rating
 *         schema:
 *           type: string
 *           enum: [all, "1", "2", "3", "4", "5"]
 *           default: all
 *         description: Filter reviews by rating
 *       - in: query
 *         name: reviewerRole
 *         schema:
 *           type: string
 *           enum: [all, user, driver]
 *           default: all
 *         description: Filter reviews by reviewer role
 *     responses:
 *       200:
 *         description: Reviews fetched successfully
 *       400:
 *         description: Invalid filter parameters
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *       500:
 *         description: Internal server error
 */

router.get(
  "/all",
  authChek,
  roleCheck("admin"),
  reviewController.getAllReviews,
);

module.exports = router;
