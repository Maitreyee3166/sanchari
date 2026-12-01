
const express = require("express");
const router = express.Router();

const journeyController = require("../../controller/user/journey.controller");
const rideRequestController = require("../../controller/user/rideRequest.controller");
const authCheck = require("../../middleware/authCheck");



/**
 * @swagger
 * /api/ride/search:
 *   post:
 *     summary: Search matching rides, nearby drivers and RouteMates
 *     description: >
 *       Searches scheduled rides with available seats, nearby online drivers,
 *       and passengers travelling on similar routes. Departure time is
 *       restricted to the same UTC calendar day within one hour before
 *       or after the requested departure time.
 *     tags:
 *       - Ride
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
 *               - pickupCoordinates
 *               - dropCoordinates
 *               - departureTime
 *             properties:
 *               pickupCoordinates:
 *                 type: array
 *                 description: Pickup coordinates in [longitude, latitude] format.
 *                 items:
 *                   type: number
 *                 minItems: 2
 *                 maxItems: 2
 *                 example: [88.3639, 22.5726]
 *
 *               dropCoordinates:
 *                 type: array
 *                 description: Drop coordinates in [longitude, latitude] format.
 *                 items:
 *                   type: number
 *                 minItems: 2
 *                 maxItems: 2
 *                 example: [87.3119, 23.5204]
 *
 *               departureTime:
 *                 type: string
 *                 format: date-time
 *                 description: Requested departure date and time.
 *                 example: "2026-12-01T10:30:00.000Z"
 *
 *               vehicleType:
 *                 type: string
 *                 enum:
 *                   - any
 *                   - bike
 *                   - car
 *                   - taxi
 *                 default: any
 *                 example: car
 *
 *               seatsRequired:
 *                 type: integer
 *                 minimum: 1
 *                 default: 1
 *                 example: 1
 *
 *     responses:
 *       200:
 *         description: Journey search completed successfully.
 * 
 *       400:
 *         description: Invalid search information.
 *
 *       401:
 *         description: Unauthorized.
 *
 *       500:
 *         description: Internal server error.
 */

router.post(
  "/search",
  authCheck,
  journeyController.searchJourneys
);


/**
 * @swagger
 * /api/ride/request:
 *   post:
 *     summary: Create a ride request
 *     description: >
 *       Passenger sends a ride request to an online driver.
 *       If rideId is null, the passenger requests a new ride.
 *       If rideId is provided, the passenger requests to join an existing ride.
 *     tags:
 *       - Ride Request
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

router.post("/requests", authCheck, rideRequestController.createRideRequest);

/**
 * @swagger
 * /api/ride/accept-request/{rideRequestId}:
 *   patch:
 *     summary: Accept a passenger ride request
 *     description: >
 *       Driver accepts a pending ride request.
 *       If rideId is null, a new Ride is created.
 *       If rideId exists, the passenger joins the existing Ride.
 *       Socket.IO notifications are sent to the passenger
 *       and existing passengers.
 *     tags:
 *       - Ride Request
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: rideRequestId
 *         required: true
 *         schema:
 *           type: string
 *         description: Ride RequestId application ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rideRequestId
 *             properties:
 *               rideRequestId:
 *                 type: string
 *                 example: "674a1234567890abcdef1234"
 *
 *     responses:
 *       200:
 *         description: Ride request accepted successfully
 *
 *       400:
 *         description: Driver unavailable or insufficient seats
 *
 *       404:
 *         description: Pending ride request or ride not found
 *
 *       409:
 *         description: Passenger already booked on this ride
 *
 *       500:
 *         description: Internal server error
 */

router.patch(
  "/accept-request/:rideRequestId",
  authCheck,
  rideRequestController.acceptRideRequest
);


/**
 * @swagger
 * /api/ride/reject-request/{rideRequestId}:
 *   patch:
 *     summary: Reject a passenger ride request
 *     description: >
 *       Driver rejects a pending ride request.
 *       The passenger receives a real-time Socket.IO notification.
 *     tags:
 *       - Ride Request
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: rideRequestId
 *         required: true
 *         schema:
 *           type: string
 *         description: Ride RequestId application ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rideRequestId
 *             properties:
 *               rideRequestId:
 *                 type: string
 *                 example: "674a1234567890abcdef1234"
 *               rejectionReason:
 *                 type: string
 *                 example: "I am unable to travel on this route."
 *
 *     responses:
 *       200:
 *         description: Ride request rejected successfully
 *       400:
 *         description: Ride request ID is required
 *       404:
 *         description: Pending ride request not found
 *       500:
 *         description: Internal server error
 */

router.patch(
  "/reject-request/:rideRequestId",
  authCheck,
  rideRequestController.rejectRideRequest
);


/**
 * @swagger
 * /api/ride/my-bookings:
 *   get:
 *     summary: Get passenger bookings
 *     description: Fetch all bookings of the logged-in passenger.
 *     tags:
 *       - Booking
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
  rideRequestController.getMyBookings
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

router.post(
  "/cancel-booking",
  authCheck,
  rideRequestController.cancelBooking
);


module.exports = router;
