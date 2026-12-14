const express = require("express");
const router = express.Router();

const AdminPaymentController = require("../../controller/admin/payment.controller");
const authChek = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");


/**
 * @swagger
 * /admin/payment/all:
 *   get:
 *     summary: Get all payments for admin
 *     description: Fetch payment transactions with global statistics, payment method breakdown, search, filters and pagination.
 *     tags: [Admin Payments]
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of transactions per page
 *
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search transaction ID, Razorpay IDs, booking ID, passenger name, passenger email or driver name
 *
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [all, pending, processing, paid, failed, refunded]
 *           default: all
 *         description: Filter by payment status
 *
 *       - in: query
 *         name: method
 *         schema:
 *           type: string
 *           enum: [all, online, cash]
 *           default: all
 *         description: Filter by payment method
 *
 *     responses:
 *       200:
 *         description: Payments fetched successfully
 *
 *       400:
 *         description: Invalid filter value
 *
 *       401:
 *         description: Unauthorized
 *
 *       403:
 *         description: Admin access required
 *
 *       500:
 *         description: Server error
 */

router.get(
  "/all",
  authChek,
  roleCheck("admin"),
  AdminPaymentController.getAllAdminPayments
);


module.exports = router;