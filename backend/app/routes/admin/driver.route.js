const express = require("express");

const AdminDriverController = require("../../controller/admin/driver.controller")
const authCheck = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");

const router = express.Router();


/**
 * @swagger
 * /admin/driver/all:
 *   get:
 *     summary: Get all drivers with pagination
 *     description: Retrieve all registered drivers with pagination support.
 *     tags:
 *       - Admin Driver
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           default: 1
 *           minimum: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           default: 10
 *           minimum: 1
 *           maximum: 100
 *         description: Number of drivers per page
 *
 *     responses:
 *       200:
 *         description: Drivers retrieved successfully
 *
 *       500:
 *         description: Internal server error
 */

router.get("/all",  authCheck, roleCheck("admin"), AdminDriverController.allDrivers);


/**
 * @swagger
 * /admin/driver/application/{userId}:
 *   get:
 *     summary: Get driver application details
 *     tags:
 *       - Admin Driver
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Driver application fetched successfully
 *       404:
 *         description: Driver application not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 */

router.get(
  "/application/:userId",
  authCheck,
  roleCheck("admin"), 
  AdminDriverController.getDriverApplicationById
);

/**
 * @swagger
 * /admin/driver/verify/{userId}:
 *   post:
 *     summary: Verify or reject driver application
 *     description: Admin can approve or reject a driver's application.
 *     tags:
 *       - Admin Driver
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: Driver application ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum:
 *                   - approved
 *                   - rejected
 *                 example: approved
 *               rejectionReason:
 *                 type: string
 *                 example: Driving license image is not clear
 *     responses:
 *       200:
 *         description: Driver application status updated successfully
 *       400:
 *         description: Invalid status or rejection reason missing
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Driver application not found
 *       500:
 *         description: Internal server error
 */

router.post(
  "/verify/:userId",
  authCheck,
  roleCheck("admin"), 
  AdminDriverController.verifyDriverApplication
);


module.exports = router;