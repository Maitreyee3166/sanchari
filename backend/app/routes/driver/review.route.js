const express = require("express");

const reviewController = require("../../controller/driver/review.controller");
const authChek = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");

const router = express.Router();


/**
 * @swagger
 * /driver/review/{driverId}:
 *   get:
 *     summary: Get all reviews of a driver
 *     description: Fetch all passenger reviews for a specific driver along with rating statistics.
 *     tags:
 *       - Driver Reviews
 *     parameters:
 *       - in: path
 *         name: driverId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ID of the driver
 *         example: 675a12345678901234567890
 *     responses:
 *       200:
 *         description: Driver reviews fetched successfully
 *       400:
 *         description: Invalid driver ID
 *       500:
 *         description: Unable to fetch reviews
 */

router.get("/:driverId", authChek, roleCheck("driver"), reviewController.getDriverReviews);



module.exports = router;
