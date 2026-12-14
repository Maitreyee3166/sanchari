const express = require("express");

const AdminDashboardController = require("../../controller/admin/dashboard.controller")
const authCheck = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");


const router = express.Router();


/**
 * @swagger
 * /admin/dashboard/stats:
 *   get:
 *     summary: Get admin dashboard statistics
 *     tags: [Admin Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard statistics fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *       500:
 *         description: Internal server error
 */

router.get(
  "/stats",
  authCheck,
  roleCheck("admin"),
  AdminDashboardController.getAdminDashboardStats
);

module.exports = router;