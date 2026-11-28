/**
 * @swagger
 * /api/ride/requests-create:
 *   post:
 *     summary: Passenger sends a ride request to a nearby driver
 *     description: Passenger selects an available driver for an active journey request.
 *     tags: [Ride]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - journeyRequestId
 *               - driverId
 *             properties:
 *               journeyRequestId:
 *                 type: string
 *                 example: "674abc123456789012345678"
 *               driverId:
 *                 type: string
 *                 example: "674abc123456789012345679"
 *     responses:
 *       201:
 *         description: Ride request sent successfully
 *       400:
 *         description: Invalid journey request or driver ID
 *       404:
 *         description: Journey request or driver not found
 *       409:
 *         description: Request already exists
 *       500:
 *         description: Internal server error
 */
// router.post(
//   "/requests-create",
//   authCheck,
//   rideRequestController.createRideRequest
// );

/**
 * @swagger
 * /api/ride/{requestId}/accept:
 *   patch:
 *     summary: Driver accepts a passenger's ride request
 *     description: Creates a scheduled ride and confirmed booking after the driver accepts.
 *     tags: [Ride Request]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: requestId
 *         required: true
 *         schema:
 *           type: string
 *         example: "674abc123456789012345678"
 *     responses:
 *       200:
 *         description: Request accepted and ride created successfully
 *       400:
 *         description: Invalid request ID
 *       404:
 *         description: Pending ride request not found
 *       409:
 *         description: Journey or driver is no longer available
 *       500:
 *         description: Internal server error
 */
router.patch(
  "/:requestId/accept",
  authCheck,
  rideRequestController.acceptRideRequest
);

/**
 * @swagger
 * /api/ride/{requestId}/reject:
 *   patch:
 *     summary: Driver rejects a passenger's ride request
 *     tags: [Ride Request]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: requestId
 *         required: true
 *         schema:
 *           type: string
 *         example: "674abc123456789012345678"
 *     responses:
 *       200:
 *         description: Ride request rejected successfully
 *       404:
 *         description: Pending ride request not found
 *       500:
 *         description: Internal server error
 */
router.patch(
  "/:requestId/reject",
  authCheck,
  rideRequestController.rejectRideRequest
);


/**
 * @swagger
 * /api/ride-requests/{bookingId}/cancel:
 *   patch:
 *     summary: Passenger cancels a confirmed booking
 *     tags: [Ride Request]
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
 *         description: Booking cancelled successfully
 *       400:
 *         description: Cancellation time expired or confirmation time missing
 *       404:
 *         description: Confirmed booking not found
 *       409:
 *         description: Booking or ride cannot be cancelled
 */

router.patch(
  "/:bookingId/cancel",
  authCheck,
  rideRequestController.cancelBooking
);
