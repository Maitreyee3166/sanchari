const express = require("express");
const router = express.Router();

const PaymentController = require("../../controller/user/payment.controller");
const authChek = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");


/**
 * @swagger
 * /payment/create-order/{bookingId}:
 *   post:
 *     summary: Create Razorpay payment order
 *     description: Creates a Razorpay order with an optional coupon discount. The backend calculates the final payable amount.
 *     tags:
 *       - Payments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bookingId
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking ID
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               couponId:
 *                 type: string
 *                 nullable: true
 *                 example: "675b12345678901234567890"
 *     responses:
 *       201:
 *         description: Payment order created successfully
 *       200:
 *         description: Existing payment order retrieved
 *       400:
 *         description: Invalid coupon, insufficient coins, or invalid payment amount
 *       404:
 *         description: Booking not found
 *       409:
 *         description: Payment already completed or cash payment already selected
 *       500:
 *         description: Unable to create payment order
 */

router.post(
  "/create-order/:bookingId",
  authChek,
  roleCheck("user"),
  PaymentController.createPaymentOrder,
);


/**
 * @swagger
 * /payment/verify:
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
  roleCheck("user"),
  PaymentController.verifyPayment
);


/**
 * @swagger
 * /payment/scratch-cards:
 *   get:
 *     summary: Get passenger scratch cards
 *     description: Retrieve all scratch cards belonging to the authenticated passenger.
 *     tags:
 *       - Payments
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Scratch cards retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Scratch cards retrieved successfully.
 *                 scratchCards:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       bookingId:
 *                         type: string
 *                       rewardCoins:
 *                         type: number
 *                         example: 30
 *                       paidAmount:
 *                         type: number
 *                         example: 604
 *                       status:
 *                         type: string
 *                         enum: [available, claimed]
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/scratch-cards",
  authChek,
   roleCheck("user"),
  PaymentController.getMyScratchCards
);


/**
 * @swagger
 * /payment/scratch-card/{scratchCardId}/claim:
 *   post:
 *     summary: Claim scratch card rewards
 *     description: Claim a scratched reward card and credit its coins to the passenger's wallet. Each card can only be claimed once.
 *     tags:
 *       - Payments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: scratchCardId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB Scratch Card ID
 *     responses:
 *       200:
 *         description: Scratch card claimed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Scratch card claimed successfully.
 *                 rewardCoins:
 *                   type: number
 *                   example: 30
 *                 wallet:
 *                   type: object
 *                   properties:
 *                     coins:
 *                       type: number
 *                       example: 30
 *                     totalEarned:
 *                       type: number
 *                       example: 30
 *       400:
 *         description: Invalid ID or scratch card already claimed
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/scratch-card/:scratchCardId/claim",
  authChek,
  roleCheck("user"),
  PaymentController.claimScratchCard
);


/**
 * @swagger
 * /payment/earned-coins:
 *   get:
 *     summary: Get logged-in user's wallet
 *     tags: [Wallet]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Wallet retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Wallet retrieved successfully.
 *                 wallet:
 *                   type: object
 *                   properties:
 *                     coins:
 *                       type: number
 *                       example: 30
 *                     totalEarned:
 *                       type: number
 *                       example: 30
 *                     totalRedeemed:
 *                       type: number
 *                       example: 0
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
router.get("/earned-coins", authChek, roleCheck("user"),
  PaymentController.getMyWallet);


/**
 * @swagger
 * /payment/passenger/history:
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
   roleCheck("user"),
  PaymentController.getPassengerPaymentHistory
);


/**
 * @swagger
 * /payment/booking/{bookingId}:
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

// router.get(
//   "/booking/:bookingId",
//   authChek,
//   PaymentController.getPaymentDetails
// );

/**
 * @swagger
 * /payment/coupons:
 *   get:
 *     summary: Get logged-in passenger coupons
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Coupons retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get("/", authChek, roleCheck("user"),
  PaymentController.getMyCoupons
);

module.exports = router;
