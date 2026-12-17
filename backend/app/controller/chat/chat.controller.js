const mongoose = require("mongoose");

const Chat = require("../../models/Chat.js");
const Message = require("../../models/Message.js");
const Booking = require("../../models/Booking.js");
const Ride = require("../../models/Ride.js");

const { ObjectId } = mongoose.Types;

class ChatController {

  // 1. Create chat after driver accepts a booking
  async createChat(req, res) {
    try {
      const { bookingId } = req.params;
      const userId = req.user.id;

      if (!ObjectId.isValid(bookingId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking ID",
        });
      }

      const booking = await Booking.findById(bookingId);

      if (!booking || booking.bookingStatus !== "confirmed") {
        return res.status(404).json({
          success: false,
          message: "Confirmed booking not found",
        });
      }

      const ride = await Ride.findById(booking.rideId);

      if (!ride) {
        return res.status(404).json({
          success: false,
          message: "Ride not found",
        });
      }

      const passengerId = booking.passengerId.toString();
      const driverId = ride.driverId.toString();

      // Only the passenger or assigned driver can create this chat
      if (
        userId !== passengerId &&
        userId !== driverId
      ) {
        return res.status(403).json({
          success: false,
          message: "You are not authorized to create this chat",
        });
      }

      // Prevent duplicate chats for the same booking
      const chat = await Chat.findOneAndUpdate(
        { bookingId: booking._id },
        {
          $setOnInsert: {
            rideId: booking.rideId,
            bookingId: booking._id,
            passengerId: booking.passengerId,
            driverId: ride.driverId,
            isActive: true,
          },
        },
        {
          new: true,
          upsert: true,
          setDefaultsOnInsert: true,
        }
      );

      return res.status(200).json({
        success: true,
        message: "Chat retrieved successfully",
        data: chat,
      });
    } catch (error) {
      console.error("Create chat error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to create chat",
      });
    }
  }

  // 2. Get all chats of logged-in user using aggregation
  async getMyChats(req, res) {
    try {
      const userId = new ObjectId(req.user.id);

      const chats = await Chat.aggregate([
        {
          $match: {
            $or: [
              { passengerId: userId },
              { driverId: userId },
            ],
          },
        },

        // Passenger details
        {
          $lookup: {
            from: "users",
            localField: "passengerId",
            foreignField: "_id",
            as: "passenger",
          },
        },
        {
          $unwind: {
            path: "$passenger",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Driver details
        {
          $lookup: {
            from: "users",
            localField: "driverId",
            foreignField: "_id",
            as: "driver",
          },
        },
        {
          $unwind: {
            path: "$driver",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Last message
        {
          $lookup: {
            from: "messages",
            let: { chatId: "$_id" },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $eq: ["$chatId", "$$chatId"],
                  },
                },
              },
              { $sort: { createdAt: -1 } },
              { $limit: 1 },
            ],
            as: "lastMessageData",
          },
        },

        // Unread messages for logged-in user
        {
          $lookup: {
            from: "messages",
            let: { chatId: "$_id" },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $and: [
                      { $eq: ["$chatId", "$$chatId"] },
                      { $eq: ["$receiverId", userId] },
                      { $eq: ["$isRead", false] },
                    ],
                  },
                },
              },
              { $count: "count" },
            ],
            as: "unreadData",
          },
        },

        {
          $addFields: {
            lastMessage: {
              $arrayElemAt: ["$lastMessageData", 0],
            },
            unreadCount: {
              $ifNull: [
                { $arrayElemAt: ["$unreadData.count", 0] },
                0,
              ],
            },
            chatUser: {
              $cond: [
                { $eq: ["$passengerId", userId] },
                {
                  _id: "$driver._id",
                  name: "$driver.name",
                  profileImage: "$driver.profileImage",
                },
                {
                  _id: "$passenger._id",
                  name: "$passenger.name",
                  profileImage: "$passenger.profileImage",
                },
              ],
            },
          },
        },

        {
          $project: {
            rideId: 1,
            bookingId: 1,
            passengerId: 1,
            driverId: 1,
            isActive: 1,
            lastMessageAt: 1,
            createdAt: 1,
            lastMessage: {
              _id: "$lastMessage._id",
              message: "$lastMessage.message",
              senderId: "$lastMessage.senderId",
              createdAt: "$lastMessage.createdAt",
            },
            chatUser: 1,
            unreadCount: 1,
          },
        },

        { $sort: { lastMessageAt: -1, createdAt: -1 } },
      ]);

      return res.status(200).json({
        success: true,
        message: "Chats fetched successfully",
        count: chats.length,
        data: chats,
      });
    } catch (error) {
      console.error("Get chats error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch chats",
      });
    }
  }

  // 3. Get chat messages using aggregation + pagination
  async getMessages(req, res) {
    try {
      const { chatId } = req.params;
      const userId = req.user.id;

      if (!ObjectId.isValid(chatId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid chat ID",
        });
      }

      const chat = await Chat.findOne({
        _id: chatId,
        $or: [
          { passengerId: userId },
          { driverId: userId },
        ],
      });

      if (!chat) {
        return res.status(404).json({
          success: false,
          message: "Chat not found or access denied",
        });
      }

      const page = Math.max(1, Number(req.query.page) || 1);
      const limit = Math.min(
        50,
        Math.max(1, Number(req.query.limit) || 20)
      );

      const skip = (page - 1) * limit;

      const matchStage = {
        chatId: new ObjectId(chatId),
      };

      const [messages, total] = await Promise.all([
        Message.aggregate([
          { $match: matchStage },
          { $sort: { createdAt: -1, _id: -1 } },
          { $skip: skip },
          { $limit: limit },

          {
            $lookup: {
              from: "users",
              localField: "senderId",
              foreignField: "_id",
              as: "sender",
            },
          },
          {
            $unwind: {
              path: "$sender",
              preserveNullAndEmptyArrays: true,
            },
          },

          {
            $project: {
              chatId: 1,
              senderId: 1,
              receiverId: 1,
              message: 1,
              messageType: 1,
              isRead: 1,
              readAt: 1,
              createdAt: 1,
              sender: {
                _id: "$sender._id",
                name: "$sender.name",
                profileImage: "$sender.profileImage",
              },
            },
          },
        ]),

        Message.countDocuments(matchStage),
      ]);

      return res.status(200).json({
        success: true,
        message: "Messages fetched successfully",
        data: messages.reverse(),
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
          hasNextPage: page * limit < total,
        },
      });
    } catch (error) {
      console.error("Get messages error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch messages",
      });
    }
  }

  // 4. Send a message
  
  // 4. Send a message with real-time Socket.IO notification
  async sendMessage(req, res) {
    try {
      const { chatId } = req.params;
      const { message } = req.body;
      const senderId = req.user.id;

      if (!ObjectId.isValid(chatId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid chat ID",
        });
      }

      if (
        typeof message !== "string" ||
        !message.trim() ||
        message.trim().length > 2000
      ) {
        return res.status(400).json({
          success: false,
          message: "Message must contain 1 to 2000 characters",
        });
      }

      const chat = await Chat.findOne({
        _id: chatId,
        $or: [
          { passengerId: senderId },
          { driverId: senderId },
        ],
      });

      if (!chat) {
        return res.status(404).json({
          success: false,
          message: "Chat not found or access denied",
        });
      }

      if (!chat.isActive) {
        return res.status(403).json({
          success: false,
          message: "This chat is no longer active",
        });
      }

      const receiverId =
        chat.passengerId.toString() === senderId
          ? chat.driverId
          : chat.passengerId;

      // Save message
      const newMessage = await Message.create({
        chatId: chat._id,
        senderId,
        receiverId,
        message: message.trim(),
        messageType: "text",
      });

      // Update chat's last message
      await Chat.updateOne(
        { _id: chat._id },
        {
          $set: {
            lastMessage: message.trim(),
            lastMessageAt: new Date(),
          },
        }
      );

      // Populate sender details using aggregation
      const populatedMessage = await Message.aggregate([
        {
          $match: {
            _id: newMessage._id,
          },
        },
        {
          $lookup: {
            from: "users",
            localField: "senderId",
            foreignField: "_id",
            as: "sender",
          },
        },
        {
          $unwind: {
            path: "$sender",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $project: {
            chatId: 1,
            senderId: 1,
            receiverId: 1,
            message: 1,
            messageType: 1,
            isRead: 1,
            readAt: 1,
            createdAt: 1,
            sender: {
              _id: "$sender._id",
              name: "$sender.name",
              profileImage: "$sender.profileImage",
            },
          },
        },
      ]);

      const messageData = populatedMessage[0];

      // Send message instantly to receiver's personal room
      const io = req.app.get("io");

      io.to(`user:${receiverId.toString()}`).emit(
        "newMessage",
        messageData
      );

      return res.status(201).json({
        success: true,
        message: "Message sent successfully",
        data: messageData,
      });
    } catch (error) {
      console.error("Send message error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to send message",
      });
    }
  }


  // 5. Mark received messages as read
  
  // 5. Mark received messages as read with real-time notification
  async markMessagesRead(req, res) {
    try {
      const { chatId } = req.params;
      const userId = req.user.id;

      if (!ObjectId.isValid(chatId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid chat ID",
        });
      }

      const chat = await Chat.findOne({
        _id: chatId,
        $or: [
          { passengerId: userId },
          { driverId: userId },
        ],
      });

      if (!chat) {
        return res.status(404).json({
          success: false,
          message: "Chat not found or access denied",
        });
      }

      const result = await Message.updateMany(
        {
          chatId: chat._id,
          receiverId: userId,
          isRead: false,
        },
        {
          $set: {
            isRead: true,
            readAt: new Date(),
          },
        }
      );

      // The other participant sent the messages being read.
      const senderId =
        chat.passengerId.toString() === userId
          ? chat.driverId
          : chat.passengerId;

      const readAt = new Date();

      // Notify the original sender about the read receipt.
      if (result.modifiedCount > 0) {
        const io = req.app.get("io");

        io.to(`user:${senderId.toString()}`).emit(
          "messageRead",
          {
            chatId: chat._id.toString(),
            readerId: userId,
            modifiedCount: result.modifiedCount,
            readAt,
          }
        );
      }

      return res.status(200).json({
        success: true,
        message: "Messages marked as read",
        modifiedCount: result.modifiedCount,
      });
    } catch (error) {
      console.error("Mark messages read error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to mark messages as read",
      });
    }
  }

};


module.exports = new ChatController();