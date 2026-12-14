const express = require("express");

const userController = require("../../controller/user/user.controller");
const authChek = require("../../middleware/authCheck");
const roleCheck = require("../../middleware/roleCheck");
const projectImage = require('../../utils/cloudinary');

const router = express.Router();


/**
 * @swagger
 * /api/user/become-driver:
 *   post:
 *     summary: Apply to become a driver
 *     description: Submit driving licence and vehicle details for admin approval.
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - licenseNumber
 *               - vehicleType
 *               - vehicleNumber
 *               - vehicleModel
 *               - licenseImage
 *               - vehicleImage
 *             properties:
 *               licenseNumber:
 *                 type: string
 *                 example: WB0120230001234
 *               vehicleType:
 *                 type: string
 *                 enum: ["car", "taxi", "auto"]
 *                 example: bike
 *               vehicleNumber:
 *                 type: string
 *                 example: WB06AB1234
 *               vehicleModel:
 *                 type: string
 *                 example: Honda Activa
 *               licenseImage:
 *                 type: string
 *                 format: binary
 *               vehicleImage:
 *                 type: string
 *                 format: binary
 *
 *     responses:
 *       201:
 *         description: Driver application submitted successfully
 *       400:
 *         description: Missing fields, images, or application already submitted
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */

router.post(
  "/become-driver",
  authChek,
  roleCheck("user"),
  projectImage.fields([
    { name: "licenseImage", maxCount: 1 },
    { name: "vehicleImage", maxCount: 1 },
  ]),
  userController.becomeDriver
);




module.exports = router;