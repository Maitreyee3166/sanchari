
const express = require("express");
const router = express.Router();

const journeyController = require("../../controller/user/journey.controller");
const authCheck = require("../../middleware/authCheck");

/**
 * @swagger
 * /api/route/create:
 *   post:
 *     summary: Create a passenger journey request
 *     description: Passenger creates a journey by providing pickup, destination, departure time and seat requirements.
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
 *               - pickupLocation
 *               - dropLocation
 *               - departureTime
 *             properties:
 *               pickupLocation:
 *                 type: object
 *                 required:
 *                   - address
 *                   - coordinates
 *                 properties:
 *                   address:
 *                     type: string
 *                     example: "Asansol Railway Station"
 *                   coordinates:
 *                     type: array
 *                     description: Longitude, latitude
 *                     items:
 *                       type: number
 *                     minItems: 2
 *                     maxItems: 2
 *                     example: [86.9524, 23.6889]
 *               dropLocation:
 *                 type: object
 *                 required:
 *                   - address
 *                   - coordinates
 *                 properties:
 *                   address:
 *                     type: string
 *                     example: "Durgapur Railway Station"
 *                   coordinates:
 *                     type: array
 *                     description: Longitude, latitude
 *                     items:
 *                       type: number
 *                     minItems: 2
 *                     maxItems: 2
 *                     example: [87.3119, 23.5204]
 *               departureTime:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-12-01T10:30:00.000Z"
 *               seatsRequired:
 *                 type: integer
 *                 default: 1
 *                 example: 1
 *               vehicleType:
 *                 type: string
 *                 default: any
 *                 example: car
 *     responses:
 *       201:
 *         description: Journey request created successfully
 *       400:
 *         description: Invalid journey details
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
// router.post(
//   "/create",
//   authCheck,
//   journeyController.createJourneyRequest
// );


module.exports = router;
