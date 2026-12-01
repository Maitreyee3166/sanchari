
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


module.exports = router;
