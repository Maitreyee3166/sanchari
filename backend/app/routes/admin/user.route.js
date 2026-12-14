const express = require("express");

const AdminUserController = require("../../controller/admin/user.controller")

const authCheck = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");

const router = express.Router();


/**
 * @swagger
 * /admin/user/all:
 *   get:
 *     summary: Get all users with pagination
 *     description: Retrieve all registered users.
 *     tags:
 *       - Admin User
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
 *         description: Number of users per page
 *
 *     responses:
 *       200:
 *         description: Drivers retrieved successfully
 *
 *       500:
 *         description: Internal server error
 */


router.get("/all", authCheck,
  roleCheck("admin"), AdminUserController.allUsers);

/**
 * @swagger
 * /admin/user/status/{id}:
 *   patch:
 *     summary: Update user active status
 *     description: Toggle a user's account status between active and inactive.
 *     tags:
 *       - Admin User
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User MongoDB ID
 *     responses:
 *       200:
 *         description: User status updated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */

router.patch(
  "/status/:id",
  authCheck,
  roleCheck("admin"),
  AdminUserController.statusUpdate
);


/**
 * @swagger
 * /admin/user/delete/{id}:
 *   delete:
 *     summary: Soft delete a user
 *     description: Marks a user as deleted by setting isDelete to true. The user record remains in the database.
 *     tags:
 *       - Admin User
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: 674a12bc34de567890123457
 *         description: User MongoDB ID
 *     responses:
 *       200:
 *         description: User deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User deleted successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     isDelete:
 *                       type: boolean
 *                       example: true
 *       400:
 *         description: Invalid ID or user already deleted
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */

router.delete(
  "/delete/:id",
  authCheck,
  roleCheck("admin"),
  AdminUserController.deleteUser
);


module.exports = router;