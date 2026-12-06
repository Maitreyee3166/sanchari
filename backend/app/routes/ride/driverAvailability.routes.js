
const express = require("express");
const router = express.Router();

const driverAvailabilityController = require("../../controller/user/driverAvailability.controller");
const rideRequestController = require("../../controller/user/rideRequest.controller");
const authCheck = require("../../middleware/authCheck");


/**
 * @swagger
 * /api/drivers/availability:
 *   patch:
 *     summary: Update driver availability
 *     description: >
 *       Allows an authenticated driver to go online or offline.
 *       When going online, the driver must provide GPS coordinates
 *       and available passenger seats. Drivers with active bookings
 *       cannot go offline.
 *     tags:
 *       - Driver
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - isAvailable
 *             properties:
 *               coordinates:
 *                 type: array
 *                 description: Current location as [longitude, latitude].
 *                 minItems: 2
 *                 maxItems: 2
 *                 items:
 *                   type: number
 *                 example: [88.3639, 22.5726]
 *
 *               totalSeats:
 *                 type: integer
 *                 minimum: 1
 *                 description: Total passenger seats available.
 *                 example: 3
 *
 *               isAvailable:
 *                 type: boolean
 *                 description: Set true to go online or false to go offline.
 *                 example: true
 *
 *     responses:
 *       200:
 *         description: Driver availability updated successfully.
 *       400:
 *         description: Invalid input or active booking prevents going offline.
 *       401:
 *         description: Unauthorized.
 *       500:
 *         description: Failed to update driver availability.
 */

router.patch(
  "/availability",
  authCheck,
  driverAvailabilityController.updateAvailability
);


/**
 * @swagger
 * /api/drivers/ride-requests:
 *   get:
 *     summary: Get pending ride requests for driver
 *     description: Fetches pending ride requests for the authenticated driver using aggregation.
 *     tags:
 *       - Driver
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Ride requests fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       500:
 *         description: Internal server error.
 */

router.get("/ride-requests", authCheck, rideRequestController.getDriverRideRequests);


/**
 * @swagger
 * /api/drivers/active-ride/{bookingId}:
 *   get:
 *     summary: Get driver's active ride details
 *     tags: [Driver]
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
 *         description: Active ride fetched successfully
 *       404:
 *         description: Active ride not found
 */
router.get(
  "/active-ride/:bookingId",
  authCheck,
  driverAvailabilityController.getDriverActiveRide
);



/**
 * @swagger
 * /api/drivers/complete-ride/{bookingId}:
 *   patch:
 *     summary: Complete driver ride and notify passengers
 *     description: >
 *       Allows an authenticated driver to complete a ride.
 *       Updates the ride status to completed, marks all confirmed
 *       bookings as trip completed, sets their payment status to
 *       pending, and sends Socket.IO notifications to all passengers
 *       so they can proceed with payment.
 *       Booking status remains confirmed until payment is successful.
 *
 *     tags:
 *       - Driver
 *
 *     security:
 *       - cookieAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: bookingId
 *         required: true
 *         description: Booking ID associated with the ride.
 *         schema:
 *           type: string
 *           example: "674abc123456789012345678"
 *
 *     responses:
 *       200:
 *         description: Ride completed and passengers notified successfully.
 *       400:
 *         description: Invalid ID or ride cannot be completed.
 *       401:
 *         description: Unauthorized. Authentication required.
 *       404:
 *         description: Booking not found or driver is not authorized.
 *       500:
 *         description: Internal server error.
 */

router.patch(
  "/complete-ride/:bookingId",
  authCheck,
  // authorizeRoles("driver"),
  driverAvailabilityController.completeDriverRide
);


module.exports = router;
