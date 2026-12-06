const express = require("express");
const router = express.Router();

const PaymentController = require("../../controller/payment/payment.controller");
const authChek = require("../../middleware/authCheck");

// const { verifyToken } = require("../middlewares/auth.middleware");

/**
 * @swagger
 * /api/payment/create-order/{bookingId}:
 *   post:
 *     summary: Create Razorpay payment order
 *     description: Creates a Razorpay order for a passenger after the driver completes the ride.
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bookingId
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking ID
 *     responses:
 *       201:
 *         description: Payment order created successfully
 *       400:
 *         description: Invalid booking ID or ride not completed
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Booking not found
 *       409:
 *         description: Payment already completed
 *       500:
 *         description: Internal server error
 */

router.post(
  "/create-order/:bookingId",
  //   verifyToken,
  authChek,
  PaymentController.createPaymentOrder,
);



/**
 * @swagger
 * /api/payment/verify:
 *   post:
 *     summary: Verify Razorpay payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - razorpay_order_id
 *               - razorpay_payment_id
 *               - razorpay_signature
 *             properties:
 *               razorpay_order_id:
 *                 type: string
 *                 example: order_U8qqYk4Zk0f3jC
 *               razorpay_payment_id:
 *                 type: string
 *                 example: pay_xxxxxxxxxxxxx
 *               razorpay_signature:
 *                 type: string
 *                 example: generated_signature
 *     responses:
 *       200:
 *         description: Payment verified successfully
 *       400:
 *         description: Invalid signature or payment details
 *       404:
 *         description: Payment order not found
 *       500:
 *         description: Payment verification failed
 */

router.post(
  "/verify",
  authChek,
  PaymentController.verifyPayment
);



/**
 * @swagger
 * /api/payment/passenger/history:
 *   get:
 *     summary: Get passenger payment history
 *     tags: [Payments]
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
 *         description: Passenger payment history fetched successfully
 *       401:
 *         description: Unauthorized
 *
 */

router.get(
  "/passenger/history",
  authChek,
  PaymentController.getPassengerPaymentHistory
);


/**
 * @swagger
 * /api/payment/driver/history:
 *   get:
 *     summary: Get driver payment history
 *     tags: [Payments]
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
  "/driver/history",
  authChek,
  PaymentController.getDriverPaymentHistory
);



/**
 * @swagger
 * /api/payment/cash/confirm/{bookingId}:
 *   patch:
 *     summary: Confirm cash payment received from passenger
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bookingId
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Cash payment confirmed successfully
 *       400:
 *         description: Payment is not eligible for confirmation
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Driver is not authorized
 *       404:
 *         description: Booking not found
 */

router.patch(
  "/cash/confirm/:bookingId",
  authChek,
  PaymentController.confirmCashPayment
);

/**
 * @swagger
 * /api/payment/booking/{bookingId}:
 *   get:
 *     summary: Get payment details by booking ID
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bookingId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Payment details fetched successfully
 *       400:
 *         description: Invalid booking ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Payment not found
 */

router.get(
  "/booking/:bookingId",
  authChek,
  PaymentController.getPaymentDetails
);


module.exports = router;
