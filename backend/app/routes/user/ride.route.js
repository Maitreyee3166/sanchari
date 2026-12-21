
const express = require("express");
const router = express.Router();

const rideController = require("../../controller/user/ride.controller");
const authCheck = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");



/**
 * @swagger
 * /ride/location/search:
 *   get:
 *     summary: Search locations using an address
 *     description: |
 *       Searches for locations using OpenStreetMap Nominatim.
 *       Converts the provided location query into geographic coordinates.
 *
 *       Returns:
 *       - Location display name.
 *       - Latitude and longitude.
 *       - GeoJSON coordinate array [longitude, latitude].
 *       - Address details and place information.
 *
 *     tags:
 *       - User Rides
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *         example: Mahishadal, West Bengal, India
 *         description: Location name or address to search.
 *
 *     responses:
 *       200:
 *         description: Location search completed successfully.
 *
 *       400:
 *         description: Location query is missing or invalid.
 *
 *       401:
 *         description: Unauthorized. Authentication token is missing or invalid.
 *
 *       403:
 *         description: Forbidden. Only passengers can search locations.
 *
 *       500:
 *         description: Failed to search location.
 */
router.get(
  "/location/search",
  authCheck,
  roleCheck("user"),
  rideController.searchLocation
);


/**
 * @swagger
 * /ride/search:
 *   post:
 *     summary: Search for matching rides and nearby drivers
 *     description: |
 *       Searches for scheduled rides matching the passenger's pickup,
 *       drop, departure time, vehicle preference and seat requirements.
 *
 *       Returns:
 *       - Matching scheduled rides based on route overlap.
 *       - Nearby available drivers without an active ride.
 *       - Estimated fare and discounted fare.
 *
 *     tags:
 *       - User Rides
 *
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RideSearchRequest'
 *
 *     responses:
 *       200:
 *         description: Journey search completed successfully.
 *
 *       400:
 *         description: Invalid passenger ID, coordinates, departure time or seat count.
 *
 *       401:
 *         description: Unauthorized. Authentication token is missing or invalid.
 *
 *       403:
 *         description: Forbidden. Only passengers can search for rides.
 *
 *       500:
 *         description: Failed to search journeys.
 */

router.post(
  "/search",
  authCheck,
  roleCheck("user"),
  rideController.searchRide
);


/**
 * @swagger
 * /ride/request/create:
 *   post:
 *     summary: Create a ride request
 *     description: >
 *       Passenger sends a ride request to an online driver.
 *       If rideId is null, the passenger requests a new ride.
 *       If rideId is provided, the passenger requests to join an existing ride.
 *     tags:
 *       - User Rides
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
 *               - driverId
 *               - pickupLocation
 *               - dropLocation
 *               - seatsRequested
 *             properties:
 *               driverId:
 *                 type: string
 *                 example: "674a1234567890abcdef1234"
 *               rideId:
 *                 type: string
 *                 nullable: true
 *                 description: Existing ride ID. Send null when requesting a new ride.
 *                 example: null
 *               pickupLocation:
 *                 type: object
 *                 required:
 *                   - address
 *                   - coordinates
 *                 properties:
 *                   address:
 *                     type: string
 *                     example: "Sector V, Salt Lake, Kolkata"
 *                   type:
 *                     type: string
 *                     example: "Point"
 *                   coordinates:
 *                     type: array
 *                     description: "[longitude, latitude]"
 *                     items:
 *                       type: number
 *                     minItems: 2
 *                     maxItems: 2
 *                     example: [88.4345, 22.5697]
 *               dropLocation:
 *                 type: object
 *                 required:
 *                   - address
 *                   - coordinates
 *                 properties:
 *                   address:
 *                     type: string
 *                     example: "Howrah Station, Howrah"
 *                   type:
 *                     type: string
 *                     example: "Point"
 *                   coordinates:
 *                     type: array
 *                     description: "[longitude, latitude]"
 *                     items:
 *                       type: number
 *                     minItems: 2
 *                     maxItems: 2
 *                     example: [88.3378, 22.5838]
 *               seatsRequested:
 *                 type: integer
 *                 minimum: 1
 *                 example: 1
 *
 *     responses:
 *       201:
 *         description: Ride request created successfully
 *       400:
 *         description: Invalid ride details or driver unavailable
 *       404:
 *         description: Driver or existing ride not found
 *       409:
 *         description: Duplicate pending request or passenger already on ride
 *       500:
 *         description: Internal server error
 */

router.post("/request/create", authCheck, roleCheck("user"), rideController.createRideRequest);


/**
 * @swagger
 * /ride/current-ride:
 *   get:
 *     summary: Get passenger's current booked ride
 *     description: Fetches the currently active booking of the authenticated passenger, including ride details, driver information, and payment details.
 *     tags:
 *       - User Rides
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current ride fetched successfully or no current ride found.
 *       400:
 *         description: Invalid passenger ID.
 *       401:
 *         description: Unauthorized. Authentication token is missing or invalid.
 *       500:
 *         description: Failed to fetch current ride.
 */

router.get("/current-ride", authCheck, roleCheck("user"),
  rideController.getCurrentRide);

/**
 * @swagger
 * /ride/my-bookings:
 *   get:
 *     summary: Get passenger bookings
 *     description: Fetch all bookings of the logged-in passenger.
 *     tags:
 *       - User Rides
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Bookings fetched successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */

router.get(
  "/my-bookings",
  authCheck,
  roleCheck("user"),
  rideController.getMyBookings
);


/**
 * @swagger
 * /api/ride/cancel-booking:
 *   post:
 *     summary: Cancel passenger booking
 *     description: >
 *       Passenger can cancel their confirmed booking
 *       within 3 minutes of confirmation.
 *       The driver and remaining passengers receive
 *       real-time Socket.IO notifications.
 *     tags:
 *       - Booking
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - bookingId
 *             properties:
 *               bookingId:
 *                 type: string
 *                 example: "674a1234567890abcdef1234"
 *     responses:
 *       200:
 *         description: Booking cancelled successfully
 *       400:
 *         description: Cancellation period expired
 *       404:
 *         description: Confirmed booking not found
 *       409:
 *         description: Booking could not be cancelled
 *       500:
 *         description: Internal server error
 */

// router.post(
//   "/cancel-booking",
//   authCheck,
//   roleCheck("user"),
//   rideRequestController.cancelBooking
// );


module.exports = router;
