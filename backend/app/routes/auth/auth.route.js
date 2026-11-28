const express = require('express');
const projectImage = require('../../utils/cloudinary');
const authController = require('../../controller/auth/auth.controller');

const authChek = require("../../middleware/authCheck");

const { userregisterSchema, loginSchema } = require('../../validation/userValidate');
const validate = require('../../middleware/joiValidate');


const router = express.Router();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register
 *     description: User Register.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - phone
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               phone:
 *                 type: string
 *               role:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: User Created Successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
router.post("/register", projectImage.single("image"), validate(userregisterSchema), authController.register);

/**
 * @swagger
 * /api/auth/verify-email:
 *   post:
 *     summary: Verify user email using OTP
 *     description: verify user email using OTP send in email.
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               otp:
 *                 type: string
 *
 *     responses:
 *       200:
 *         description: Email verified successfully
 *       400:
 *         description: Invalid request, invalid OTP, expired OTP, or email already verified
 *       404:
 *         description: Email does not exist
 *       500:
 *         description: Server error
 */
router.post("/verify-email", authController.verifyEmail);

/**
 * @swagger
 * /api/auth/resend-otp:
 *   post:
 *     summary: Resend OTP in Email
 *     description: OTP send in Email.
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       200:
 *         description: A new OTP has been sent to your email
 *       400:
 *         description: Email is required or email already verified
 *       404:
 *         description: Email does not exist
 *       500:
 *         description: Unable to verify email, please try again later
 */
router.post("/resend-otp", authController.resendOTP);

/**
 * @swagger
 * /api/auth/forgot-password:
 *   post:
 *     summary: Reset OTP 
 *     description: Reset OTP send in Email.
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       200:
 *         description: A new OTP has been sent to your email
 *       400:
 *         description: Email is required 
 *       404:
 *         description: Email does not exist
 *       500:
 *         description: Unable to process your request. Please try again later.
 */
router.post("/forgot-password", authController.forgotPassword);

/**
 * @swagger
 * /api/auth/reset-password:
 *   post:
 *     summary: Password Reset
 *     description: Reset Password.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *               - newPassword
 *               - confirmPassword            
 *             properties:
 *               email:
 *                 type: string
 *               otp:
 *                 type: string
 *               newPassword:
 *                 type: string
 *               confirmPassword:
 *                 type: string
 *     responses:
 *       201:
 *         description: User Created Successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
router.post("/reset-password", authController.resetPassword);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login
 *     description: Login. 
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: User logged successfully
 *       400:
 *         description: All fields required
 *       401:
 *         description: Invalid Credentials
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal Server Error
 */
router.post("/login", validate(loginSchema), authController.login);

/**
 * @swagger
 * /api/auth/refresh-token:
 *   post:
 *     summary: New access token
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string                
 *     responses:
 *       200:
 *         description: Access token refreshed successfully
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
 *                 accessToken:
 *                   type: string                  
 *       401:
 *         description: Invalid or expired refresh token
 *
 *       500:
 *         description: Internal server error
 */
router.post("/refresh-token", authController.refreshToken);

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Logout
 *     description: Logs out the authenticated user by invalidating their refresh token.
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: "refresh_token"
 *     responses:
 *       200:
 *         description: Logged out successfully
 *       400:
 *         description: Refresh token is required
 *       401:
 *         description: Invalid refresh token
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal Server Error
 */
router.post("/logout", authChek, authController.logout);


module.exports = router;