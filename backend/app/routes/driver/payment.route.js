const express = require("express");
const router = express.Router();

const DriverPaymentController = require("../../controller/driver/payment.controller");
const authChek = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");


/**
 * @swagger
 * /driver/payment/earnings:
 *   get:
 *     summary: Get driver earnings and recent transactions
 *     description: |
 *       Fetches the authenticated driver's earnings summary
 *       and recent payment transactions.
 *       Only paid transactions contribute to total earnings.
 *     tags:
 *       - Driver Payments
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *           minimum: 1
 *         description: Page number
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *           minimum: 1
 *           maximum: 100
 *         description: Number of transactions per page
 *
 *     responses:
 *       200:
 *         description: Driver earnings fetched successfully
 *
 *       400:
 *         description: Invalid driver ID
 *
 *       401:
 *         description: Unauthorized
 *
 *       403:
 *         description: Driver access required
 *
 *       500:
 *         description: Internal server error
 */


router.get(
  "/earnings",
  authChek,
  roleCheck("driver"),
  DriverPaymentController.getDriverEarnings
);


/**
 * @swagger
 * /driver/payment/history:
 *   get:
 *     summary: Get driver payment history
 *     tags: [Driver Payments]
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
 *     responses:
 *       200:
 *         description: Driver payment history fetched successfully
 *       401:
 *         description: Unauthorized
 */

router.get(
  "/history",
  authChek,
  roleCheck("driver"),
  DriverPaymentController.getDriverPaymentHistory
);



module.exports = router;