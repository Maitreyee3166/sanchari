

const express = require("express");

const chatController = require("../../controller/chat/chat.controller.js");
const authMiddleware = require("../../middleware/authCheck.js");

const router = express.Router();

/**
 * @swagger
 * /chat/create/{bookingId}:
 *   post:
 *     summary: Create or retrieve a booking chat
 *     description: Creates one private conversation for a confirmed booking. Only its passenger or assigned driver can access it.
 *     tags: [Chat]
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
 *         description: Chat retrieved or created successfully
 *       400:
 *         description: Invalid booking ID
 *       403:
 *         description: Unauthorized access
 *       404:
 *         description: Confirmed booking or ride not found
 *       500:
 *         description: Server error
 */
router.post("/create/:bookingId", authMiddleware, chatController.createChat);

/**
 * @swagger
 * /chat:
 *   get:
 *     summary: Get all chats of logged-in user
 *     description: Returns passenger or driver conversations with last message and unread count.
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Chats fetched successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get("/", authMiddleware, chatController.getMyChats);


/**
 * @swagger
 * /chat/{chatId}/messages:
 *   get:
 *     summary: Get messages of a conversation
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: chatId
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *           maximum: 50
 *     responses:
 *       200:
 *         description: Messages fetched successfully
 *       400:
 *         description: Invalid chat ID
 *       404:
 *         description: Chat not found or access denied
 *       500:
 *         description: Server error
 */

router.get("/:chatId/messages", authMiddleware, chatController.getMessages);


/**
 * @swagger
 * /chat/{chatId}/messages/send:
 *   post:
 *     summary: Send a message
 *     description: Saves a text message in the conversation. Real-time delivery is handled through Socket.IO.
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: chatId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SendMessage'
 *     responses:
 *       201:
 *         description: Message sent successfully
 *       400:
 *         description: Invalid message or chat ID
 *       403:
 *         description: Chat is inactive
 *       404:
 *         description: Chat not found or access denied
 *       500:
 *         description: Server error
 */

router.post("/:chatId/messages/send", authMiddleware, chatController.sendMessage);

/**
 * @swagger
 * /chat/{chatId}/read:
 *   patch:
 *     summary: Mark received messages as read
 *     description: Marks all unread messages received by the logged-in user in this conversation as read.
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: chatId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Messages marked as read
 *       400:
 *         description: Invalid chat ID
 *       404:
 *         description: Chat not found or access denied
 *       500:
 *         description: Server error
 */
router.patch("/:chatId/read", authMiddleware, chatController.markMessagesRead);

module.exports = router;

