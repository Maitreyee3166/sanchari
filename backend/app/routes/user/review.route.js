const express = require("express");

const reviewController = require("../../controller/user/review.controller");
const authChek = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");

const router = express.Router();

/**
 * @swagger
 * /review/create:
 *   post:
 *     summary: Submit a ride review
 *     description: Allows a passenger to review a driver or a driver to review a passenger after a completed and paid booking.
 *     tags:
 *       - User Reviews
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - bookingId
 *               - rating
 *             properties:
 *               bookingId:
 *                 type: string
 *                 example: "675abc123456789012345678"
 *               rating:
 *                 type: number
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 5
 *               comment:
 *                 type: string
 *                 example: "Very good experience! Safe driving."
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - Safe driving
 *                   - On time
 *                   - Friendly driver
 *     responses:
 *       201:
 *         description: Review submitted successfully
 *       400:
 *         description: Invalid rating or booking not completed and paid
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: User is not part of this booking
 *       404:
 *         description: Booking not found
 *       409:
 *         description: Review already submitted
 *       500:
 *         description: Internal server error
 */

router.post("/create", authChek, roleCheck("user"), reviewController.createReview);


module.exports = router;