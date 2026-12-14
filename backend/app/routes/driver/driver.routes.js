
const express = require("express");
const router = express.Router();

const driverController = require("../../controller/driver/driver.controller");

const authCheck = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");


/**
 * @swagger
 * /driver/availability:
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
  roleCheck("driver"),
  driverController.updateAvailability
);

/**
 * @swagger
 * /api/driver/dashboard:
 *   get:
 *     summary: Get driver dashboard
 *     description: Fetch driver profile, dashboard statistics, earnings, weekly earnings, and rides.
 *     tags:
 *       - Driver Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Driver dashboard fetched successfully
 *       401:
 *         description: Unauthorized - Authentication required
 *       403:
 *         description: Forbidden - Driver access only
 *       500:
 *         description: Internal server error
 */
router.get(
  "/dashboard",
  authCheck,
  roleCheck("driver"),
  driverController.driverDashboard
);

/**
 * @swagger
 * /driver/active-ride/{bookingId}:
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
// router.get(
//   "/active-ride/:bookingId",
//   authCheck,
//   roleCheck("driver"),
//   driverController.getDriverActiveRide
// );







module.exports = router;