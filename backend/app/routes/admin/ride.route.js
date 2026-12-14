
const express = require("express");
const router = express.Router();

const adminRideController = require("../../controller/admin/ride.controller");

const authCheck = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");


/**
 * @swagger
 * /admin/ride:
 *   get:
 *     summary: Get all rides for admin
 *     description: Returns passenger-wise booking records with passenger, driver and ride details.
 *     tags: [Admin Rides]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search booking ID, passenger, driver or route.
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [all, completed, ongoing, pending, cancelled]
 *           default: all
 *     responses:
 *       200:
 *         description: Admin rides fetched successfully
 *       400:
 *         description: Invalid status filter
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *       500:
 *         description: Server error
 */
router.get(
  "/",
  authCheck,
  roleCheck("admin"),
  adminRideController.getAllRides
);

module.exports = router;
