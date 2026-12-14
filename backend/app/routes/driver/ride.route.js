const express = require("express");
const router = express.Router();

const driverRideController = require("../../controller/driver/ride.controller");
const authCheck = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");

/**
 * @swagger
 * /driver/ride/ride-requests:
 *   get:
 *     summary: Get pending ride requests for driver
 *     description: Fetches pending ride requests for the authenticated driver using aggregation.
 *     tags:
 *       - Driver Rides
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

router.get("/ride-requests", authCheck, roleCheck("driver"),
  driverRideController.getDriverRideRequests);


/**
 * @swagger
 * /driver/ride/accept-request/{rideRequestId}:
 *   patch:
 *     summary: Accept a passenger ride request
 *     description: >
 *       Driver accepts a pending ride request.
 *       If rideId is null, a new Ride is created.
 *       If rideId exists, the passenger joins the existing Ride.
 *       Socket.IO notifications are sent to the passenger
 *       and existing passengers.
 *     tags:
 *       - Driver Rides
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
  roleCheck("driver"),
  driverRideController.acceptRideRequest
);


/**
 * @swagger
 * /driver/ride/reject-request/{rideRequestId}:
 *   patch:
 *     summary: Reject a passenger ride request
 *     description: >
 *       Driver rejects a pending ride request.
 *       The passenger receives a real-time Socket.IO notification.
 *     tags:
 *       - Driver Rides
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
  roleCheck("driver"),
  driverRideController.rejectRideRequest
);


/**
 * @swagger
 * /driver/ride/current-ride/{bookingId}:
 *   get:
 *     summary: Get passenger's current booked ride
 *     description: Fetches the currently active booking of the authenticated passenger, including ride details, driver information, and payment details.
 *     tags:
 *       - Driver Rides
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

router.get("/current-ride/:bookingId", authCheck, roleCheck("driver"),
  driverRideController.getDriverActiveRide);


  /**
 * @swagger
 * /driver/ride/complete-ride/{bookingId}:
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
 *       - Driver Rides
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
  roleCheck("driver"),
  driverRideController.completeRide
);


/**
 * @swagger
 * /driver/ride/my-rides:
 *   get:
 *     summary: Get all rides of the logged-in driver
 *     description: Fetches all passenger bookings associated with the authenticated driver. Supports filtering by ride category, searching, pagination, and returns category-wise ride counts.
 *     tags:
 *       - Driver Rides
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: status
 *         required: false
 *         schema:
 *           type: string
 *           enum:
 *             - all
 *             - upcoming
 *             - ongoing
 *             - completed
 *             - cancelled
 *           default: all
 *         description: Filter rides by category.
 *
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *         description: Search by passenger name, booking ID, ride ID, pickup location or drop location.
 *
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           default: 1
 *           minimum: 1
 *         description: Page number.
 *
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           default: 10
 *           minimum: 1
 *           maximum: 50
 *         description: Number of rides per page.
 *
 *     responses:
 *       200:
 *         description: Driver rides fetched successfully.
 *
 *       400:
 *         description: Invalid driver ID or ride status.
 *
 *       401:
 *         description: Unauthorized. Authentication token is missing or invalid.
 *
 *       500:
 *         description: Failed to fetch driver rides.
 */

router.get(
  "/my-rides",
  authCheck,
  roleCheck("driver"),
  driverRideController.getDriverMyRides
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

// router.get(
//   "/my-bookings",
//   authCheck,
//   driverRideController.getMyBookings
// );



module.exports = router;
