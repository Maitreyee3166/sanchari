const express = require("express");

const AdminBookingController = require("../../controller/admin/booking.controller")
const authCheck = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");

const router = express.Router();


/**
 * @swagger
 * /admin/bookings:
 *   get:
 *     summary: Get all bookings for admin
 *     description: Returns passenger booking records with passenger, driver, ride and payment details.
 *     tags: [Admin Bookings]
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
 *         description: Search booking ID, rider, driver, phone or route.
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [all, confirmed, pending, completed, cancelled]
 *           default: all
 *       - in: query
 *         name: paymentStatus
 *         schema:
 *           type: string
 *           enum: [all, paid, pending, refunded]
 *           default: all
 *     responses:
 *       200:
 *         description: Admin bookings fetched successfully
 *       400:
 *         description: Invalid filter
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
  AdminBookingController.getAllBookings
);

module.exports = router;