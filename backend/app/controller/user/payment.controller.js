const mongoose = require("mongoose");
const Booking = require("../../models/Booking");
const Payment = require("../../models/Payment");
const razorpay = require("../../config/razorpay");
const crypto = require("crypto");
const ScratchCard = require("../../models/ScratchCard");
const User = require("../../models/User");
const Coupon = require("../../models/Coupon");

class PaymentController {
  async createPaymentOrder(req, res) {
    try {
      const { bookingId } = req.params;
      const { couponId } = req.body;
      const passengerId = req.user.id;

      // 1. Validate booking ID
      if (!mongoose.Types.ObjectId.isValid(bookingId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking ID.",
        });
      }

      // 2. Find booking and ride
      const bookingResult = await Booking.aggregate([
        {
          $match: {
            _id: new mongoose.Types.ObjectId(bookingId),
            passengerId: new mongoose.Types.ObjectId(passengerId),
          },
        },
        {
          $lookup: {
            from: "rides",
            localField: "rideId",
            foreignField: "_id",
            as: "ride",
          },
        },
        { $unwind: "$ride" },
        {
          $project: {
            _id: 1,
            passengerId: 1,
            rideId: 1,
            seatsBooked: 1,
            fare: 1,
            bookingStatus: 1,
            paymentStatus: 1,
            tripCompletedAt: 1,
            driverId: "$ride.driverId",
            rideStatus: "$ride.status",
          },
        },
      ]);

      if (!bookingResult.length) {
        return res.status(404).json({
          success: false,
          message: "Booking not found.",
        });
      }

      const booking = bookingResult[0];

      // 3. Check ride completion
      if (booking.rideStatus !== "completed" || !booking.tripCompletedAt) {
        return res.status(400).json({
          success: false,
          message: "Payment is available only after ride completion.",
        });
      }

      // 4. Check booking status
      if (booking.bookingStatus !== "confirmed") {
        return res.status(400).json({
          success: false,
          message: "This booking is not eligible for payment.",
        });
      }

      // 5. Validate original fare
      const originalAmount = Number(booking.fare);

      if (!Number.isFinite(originalAmount) || originalAmount <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking fare.",
        });
      }

      // 6. Find existing payment
      const existingPayment = await Payment.findOne({
        bookingId: booking._id,
      });

      if (existingPayment && existingPayment.paymentMethod !== "online") {
        return res.status(409).json({
          success: false,
          message: "Cash payment has already been selected.",
        });
      }

      if (existingPayment?.paymentStatus === "paid") {
        return res.status(409).json({
          success: false,
          message: "Payment has already been completed.",
        });
      }

      // 7. Validate coupon and calculate discount
      let selectedCoupon = null;
      let discountAmount = 0;

      if (couponId) {
        if (!mongoose.Types.ObjectId.isValid(couponId)) {
          return res.status(400).json({
            success: false,
            message: "Invalid coupon ID.",
          });
        }

        selectedCoupon = await Coupon.findOne({
          _id: couponId,
          passengerId,
          status: "available",
          $or: [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }],
        });

        if (!selectedCoupon) {
          return res.status(400).json({
            success: false,
            message: "Coupon is unavailable or expired.",
          });
        }

        // Ensure the passenger still has enough coins
        const user = await User.findById(passengerId).select("wallet.coins");

        if (!user || user.wallet.coins < selectedCoupon.coinsToRedeem) {
          return res.status(400).json({
            success: false,
            message: "Insufficient coins for this coupon.",
          });
        }

        discountAmount = Number(selectedCoupon.discountAmount);

        if (!Number.isFinite(discountAmount) || discountAmount <= 0) {
          return res.status(400).json({
            success: false,
            message: "Invalid coupon discount.",
          });
        }
      }

      // 8. Calculate final amount on backend
      const finalAmount = originalAmount - discountAmount;

      if (finalAmount <= 0) {
        return res.status(400).json({
          success: false,
          message: "Coupon discount cannot cover the entire fare.",
        });
      }

      // Razorpay accepts paise, not rupees
      const amountInPaise = Math.round(finalAmount * 100);

      if (!Number.isSafeInteger(amountInPaise) || amountInPaise <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid payment amount.",
        });
      }

      // 9. Reuse existing order only if coupon and amount match
      const sameCoupon =
        String(existingPayment?.couponId || "") ===
        String(selectedCoupon?._id || "");

      const sameAmount = Number(existingPayment?.amount) === finalAmount;

      if (
        existingPayment?.paymentStatus === "processing" &&
        existingPayment.razorpayOrderId &&
        sameCoupon &&
        sameAmount
      ) {
        return res.status(200).json({
          success: true,
          message: "Existing payment order retrieved.",
          key: process.env.RAZORPAY_KEY_ID,
          orderId: existingPayment.razorpayOrderId,
          amount: amountInPaise,
          currency: "INR",
          bookingId: booking._id,
          originalAmount,
          discountAmount,
          finalAmount,
          couponId: existingPayment.couponId,
        });
      }

      // 10. Create Razorpay order
      const razorpayOrder = await razorpay.orders.create({
        amount: amountInPaise,
        currency: "INR",
        receipt: `booking_${booking._id}`,
        notes: {
          bookingId: booking._id.toString(),
          passengerId: passengerId.toString(),
          rideId: booking.rideId.toString(),
          couponId: selectedCoupon ? selectedCoupon._id.toString() : "",
        },
      });

      // 11. Save payment details
      const payment = await Payment.findOneAndUpdate(
        { bookingId: booking._id },
        {
          $set: {
            rideId: booking.rideId,
            passengerId: booking.passengerId,
            driverId: booking.driverId,

            // Store discounted amount in rupees
            amount: finalAmount,

            currency: "INR",
            paymentMethod: "online",
            paymentStatus: "processing",

            // Store applied coupon
            couponId: selectedCoupon ? selectedCoupon._id : null,

            razorpayOrderId: razorpayOrder.id,
            razorpayPaymentId: null,
            razorpaySignature: null,
            paidAt: null,
          },
        },
        {
          new: true,
          upsert: true,
          runValidators: true,
        },
      );

      // 12. Update booking payment status
      await Booking.updateOne(
        { _id: booking._id },
        {
          $set: {
            paymentStatus: "processing",
          },
        },
      );

      // 13. Send response
      return res.status(201).json({
        success: true,
        message: "Payment order created successfully.",
        key: process.env.RAZORPAY_KEY_ID,
        orderId: payment.razorpayOrderId,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        bookingId: booking._id,
        originalAmount,
        discountAmount,
        finalAmount,
        couponId: payment.couponId,
      });
    } catch (error) {
      console.error("Create Payment Order Error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to create payment order.",
        error: error.message,
      });
    }
  }

  async verifyPayment(req, res) {
    const session = await mongoose.startSession();

    try {
      const passengerId = req.user.id;

      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
        req.body;

      // 1. Validate request
      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return res.status(400).json({
          success: false,
          message: "Missing payment verification details.",
        });
      }

      // 2. Find payment belonging to this passenger
      const payment = await Payment.findOne({
        razorpayOrderId: razorpay_order_id,
        passengerId,
        paymentMethod: "online",
      });

      if (!payment) {
        return res.status(404).json({
          success: false,
          message: "Payment record not found.",
        });
      }

      // 3. Handle duplicate verification requests
      if (payment.paymentStatus === "paid") {
        const scratchCard = await ScratchCard.findOne({
          bookingId: payment.bookingId,
        });

        return res.status(200).json({
          success: true,
          message: "Payment already verified.",
          paymentStatus: "paid",
          bookingStatus: "completed",
          bookingId: payment.bookingId,
          paymentId: payment._id,
          amount: payment.amount,
          paidAt: payment.paidAt,
          scratchCard,
        });
      }

      if (payment.paymentStatus !== "processing") {
        return res.status(400).json({
          success: false,
          message: "Payment is not in processing state.",
          paymentStatus: payment.paymentStatus,
        });
      }

      // 4. Verify Razorpay signature
      const secret = process.env.RAZORPAY_KEY_SECRET;

      if (!secret) {
        throw new Error("Razorpay secret is not configured.");
      }

      const generatedSignature = crypto
        .createHmac("sha256", secret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      const receivedBuffer = Buffer.from(razorpay_signature, "hex");
      const generatedBuffer = Buffer.from(generatedSignature, "hex");

      if (
        receivedBuffer.length !== generatedBuffer.length ||
        !crypto.timingSafeEqual(receivedBuffer, generatedBuffer)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid payment signature.",
        });
      }

      // 5. Fetch payment from Razorpay
      let razorpayPayment;

      try {
        razorpayPayment = await razorpay.payments.fetch(razorpay_payment_id);
      } catch (error) {
        console.error("Razorpay Fetch Error:", error);

        return res.status(400).json({
          success: false,
          message: "Unable to verify payment with Razorpay.",
        });
      }

      // 6. Validate Razorpay payment details
      if (
        razorpayPayment.order_id !== razorpay_order_id ||
        Number(razorpayPayment.amount) !== Math.round(payment.amount * 100) ||
        razorpayPayment.currency !== payment.currency
      ) {
        return res.status(400).json({
          success: false,
          message: "Payment details do not match our records.",
        });
      }

      if (razorpayPayment.status !== "captured") {
        return res.status(400).json({
          success: false,
          message: "Payment has not been captured.",
          razorpayStatus: razorpayPayment.status,
        });
      }

      let finalPayment;
      let finalScratchCard;

      // 7. Complete payment, booking, coupon redemption and rewards
      await session.withTransaction(async () => {
        const paidAt = new Date();

        // 7.1 Mark payment as paid
        const updatedPayment = await Payment.findOneAndUpdate(
          {
            _id: payment._id,
            passengerId,
            paymentStatus: "processing",
          },
          {
            $set: {
              paymentStatus: "paid",
              razorpayPaymentId: razorpay_payment_id,
              razorpaySignature: razorpay_signature,
              paidAt,
            },
          },
          {
            new: true,
            session,
          },
        );

        if (!updatedPayment) {
          throw new Error("Payment could not be updated.");
        }

        // 7.2 Mark booking as completed
        const updatedBooking = await Booking.findOneAndUpdate(
          {
            _id: payment.bookingId,
            passengerId,
            bookingStatus: "confirmed",
            paymentStatus: "processing",
          },
          {
            $set: {
              bookingStatus: "completed",
              paymentStatus: "paid",
              paidAt,
            },
          },
          {
            new: true,
            session,
          },
        );

        if (!updatedBooking) {
          throw new Error("Booking could not be completed.");
        }

        // 7.3 Redeem coupon if one was applied
        if (updatedPayment.couponId) {
          const coupon = await Coupon.findOneAndUpdate(
            {
              _id: updatedPayment.couponId,
              passengerId,
              status: "available",
              $or: [{ expiresAt: null }, { expiresAt: { $gt: paidAt } }],
            },
            {
              $set: {
                status: "used",
                usedBookingId: payment.bookingId,
                usedAt: paidAt,
              },
            },
            {
              new: true,
              session,
            },
          );

          if (!coupon) {
            throw new Error("Coupon is no longer available or has expired.");
          }

          // Deduct coins only after successful payment verification
          const updatedUser = await User.findOneAndUpdate(
            {
              _id: passengerId,
              "wallet.coins": {
                $gte: coupon.coinsToRedeem,
              },
            },
            {
              $inc: {
                "wallet.coins": -coupon.coinsToRedeem,
                "wallet.totalRedeemed": coupon.coinsToRedeem,
              },
            },
            {
              new: true,
              session,
            },
          );

          if (!updatedUser) {
            throw new Error("Insufficient wallet coins for coupon redemption.");
          }
        }

        // 7.4 Calculate reward coins from actual amount paid
        const rewardCoins = Math.floor(Number(updatedPayment.amount) / 100) * 5;

        // 7.5 Create one scratch card per booking
        finalScratchCard = await ScratchCard.findOneAndUpdate(
          {
            bookingId: updatedPayment.bookingId,
          },
          {
            $setOnInsert: {
              passengerId: updatedPayment.passengerId,
              bookingId: updatedPayment.bookingId,
              paymentId: updatedPayment._id,
              paidAmount: updatedPayment.amount,
              rewardCoins,
              status: "available",
            },
          },
          {
            upsert: true,
            new: true,
            session,
            setDefaultsOnInsert: true,
          },
        );

        finalPayment = updatedPayment;
      });

      // 8. Fetch final records
      finalPayment = await Payment.findById(payment._id);

      finalScratchCard = await ScratchCard.findOne({
        bookingId: payment.bookingId,
      });

      const user = await User.findById(passengerId).select("wallet");

      // 9. Emit socket events if you use these events in your app
      const io = req.app.get("io");

      if (io) {
        io.to(`user:${passengerId}`).emit("paymentSuccessful", {
          bookingId: payment.bookingId,
          paymentId: finalPayment._id,
          paymentStatus: "paid",
        });

        io.to(`user:${payment.driverId}`).emit("passengerPaymentReceived", {
          bookingId: payment.bookingId,
          paymentId: finalPayment._id,
          amount: finalPayment.amount,
        });
      }

      // 10. Send response
      return res.status(200).json({
        success: true,
        message: "Payment verified successfully.",
        paymentStatus: finalPayment.paymentStatus,
        bookingStatus: "completed",
        bookingId: finalPayment.bookingId,
        paymentId: finalPayment._id,
        amount: finalPayment.amount,
        paidAt: finalPayment.paidAt,
        scratchCard: finalScratchCard,
        wallet: user?.wallet || null,
      });
    } catch (error) {
      console.error("Verify Payment Error:", error);

      return res.status(500).json({
        success: false,
        message: error.message || "Payment verification failed.",
      });
    } finally {
      await session.endSession();
    }
  }

  async claimScratchCard(req, res) {
    const session = await mongoose.startSession();

    try {
      const passengerId = req.user.id;
      const { scratchCardId } = req.params;

      if (!mongoose.Types.ObjectId.isValid(scratchCardId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid scratch card ID.",
        });
      }

      let claimedCard;
      let generatedCoupon = null;

      // Coupon conversion values
      const couponConversion = {
        30: 10,
        60: 20,
        100: 40,
        150: 60,
      };

      await session.withTransaction(async () => {
        // 1. Claim scratch card
        claimedCard = await ScratchCard.findOneAndUpdate(
          {
            _id: scratchCardId,
            passengerId,
            status: "available",
          },
          {
            $set: {
              status: "claimed",
              scratchedAt: new Date(),
              claimedAt: new Date(),
            },
          },
          {
            new: true,
            session,
          },
        );

        if (!claimedCard) {
          throw new Error("Scratch card already claimed or not found.");
        }

        // 2. Credit coins to wallet
        const updatedUser = await User.findByIdAndUpdate(
          passengerId,
          {
            $inc: {
              "wallet.coins": claimedCard.rewardCoins,
              "wallet.totalEarned": claimedCard.rewardCoins,
            },
          },
          {
            new: true,
            session,
          },
        );

        if (!updatedUser) {
          throw new Error("Passenger wallet not found.");
        }

        // 3. Check coupon conversion
        const discountAmount = couponConversion[claimedCard.rewardCoins];

        // 4. Generate coupon if reward matches conversion table
        if (discountAmount) {
          const couponCode = `SANCHARI-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

          const [coupon] = await Coupon.create(
            [
              {
                passengerId,
                scratchCardId: claimedCard._id,
                couponCode,
                coinsToRedeem: claimedCard.rewardCoins,
                discountAmount,
                status: "available",
              },
            ],
            { session },
          );

          generatedCoupon = coupon;
        }
      });

      // 5. Fetch updated wallet
      const user = await User.findById(passengerId).select("wallet");

      return res.status(200).json({
        success: true,
        message: "Scratch card claimed successfully.",
        rewardCoins: claimedCard.rewardCoins,
        wallet: user.wallet,
        coupon: generatedCoupon
          ? {
              _id: generatedCoupon._id,
              couponCode: generatedCoupon.couponCode,
              coinsToRedeem: generatedCoupon.coinsToRedeem,
              discountAmount: generatedCoupon.discountAmount,
              status: generatedCoupon.status,
            }
          : null,
      });
    } catch (error) {
      console.error("Claim Scratch Card Error:", error);

      return res.status(400).json({
        success: false,
        message: error.message,
      });
    } finally {
      await session.endSession();
    }
  }

  async getMyCoupons(req, res) {
    try {
      const passengerId = req.user.id;

      // 1. Check existing available coupon
      let coupon = await Coupon.findOne({
        passengerId,
        status: "available",
      });

      // 2. If coupon exists, return it
      if (coupon) {
        return res.status(200).json({
          success: true,
          message: "Coupons retrieved successfully.",
          coupons: [coupon],
        });
      }

      // 3. Get passenger wallet
      const passenger = await User.findById(passengerId).select("wallet");

      if (!passenger) {
        return res.status(404).json({
          success: false,
          message: "Passenger not found.",
        });
      }

      const coins = passenger.wallet?.coins || 0;

      // 4. Determine coupon tier from accumulated coins
      let couponDetails = null;

      if (coins >= 150) {
        couponDetails = { coinsToRedeem: 150, discountAmount: 60 };
      } else if (coins >= 100) {
        couponDetails = { coinsToRedeem: 100, discountAmount: 40 };
      } else if (coins >= 60) {
        couponDetails = { coinsToRedeem: 60, discountAmount: 20 };
      } else if (coins >= 30) {
        couponDetails = { coinsToRedeem: 30, discountAmount: 10 };
      }

      // 5. Not enough coins
      if (!couponDetails) {
        return res.status(200).json({
          success: true,
          message: "Not enough coins to generate a coupon.",
          coupons: [],
        });
      }

      // 6. Generate coupon
      coupon = await Coupon.create({
        passengerId,
        couponCode: `SANCHARI${Date.now()}`,
        coinsToRedeem: couponDetails.coinsToRedeem,
        discountAmount: couponDetails.discountAmount,
      });

      return res.status(200).json({
        success: true,
        message: "Coupon generated successfully.",
        coupons: [coupon],
      });
    } catch (error) {
      console.error("Get My Coupons Error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to retrieve coupons.",
        error: error.message,
      });
    }
  }

  async getMyWallet(req, res) {
    try {
      const userId = req.user.id;

      const user = await User.findById(userId).select("wallet");

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found.",
        });
      }

      const wallet = user.wallet || {
        coins: 0,
        totalEarned: 0,
        totalRedeemed: 0,
      };

      return res.status(200).json({
        success: true,
        message: "Wallet retrieved successfully.",
        wallet: {
          coins: wallet.coins || 0,
          totalEarned: wallet.totalEarned || 0,
          totalRedeemed: wallet.totalRedeemed || 0,
        },
      });
    } catch (error) {
      console.error("Get Wallet Error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to retrieve wallet.",
      });
    }
  }

  async getMyScratchCards(req, res) {
    try {
      const passengerId = req.user.id;

      const scratchCards = await ScratchCard.find({
        passengerId,
      }).sort({ createdAt: -1 });

      return res.status(200).json({
        success: true,
        message: "Scratch cards retrieved successfully.",
        scratchCards,
      });
    } catch (error) {
      console.error("Get Scratch Cards Error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to retrieve scratch cards.",
      });
    }
  }

  async getPassengerPaymentHistory(req, res) {
    try {
      const passengerId = req.user.id;

      const page = Math.max(1, Number(req.query.page) || 1);
      const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
      const skip = (page - 1) * limit;

      const passengerObjectId = new mongoose.Types.ObjectId(passengerId);

      const matchStage = {
        passengerId: passengerObjectId,
      };

      const [result] = await Payment.aggregate([
        {
          $match: matchStage,
        },
        {
          $sort: {
            createdAt: -1,
          },
        },
        {
          $facet: {
            payments: [
              { $skip: skip },
              { $limit: limit },

              {
                $lookup: {
                  from: "rides",
                  localField: "rideId",
                  foreignField: "_id",
                  as: "ride",
                },
              },
              {
                $unwind: {
                  path: "$ride",
                  preserveNullAndEmptyArrays: true,
                },
              },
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
              {
                $project: {
                  bookingId: 1,
                  rideId: 1,
                  amount: 1,
                  currency: 1,
                  paymentMethod: 1,
                  paymentStatus: 1,
                  razorpayOrderId: 1,
                  razorpayPaymentId: 1,
                  paidAt: 1,
                  createdAt: 1,

                  rideStatus: "$ride.status",

                  driver: {
                    _id: "$driver._id",
                    name: "$driver.name",
                    email: "$driver.email",
                    phone: "$driver.phone",
                  },
                },
              },
            ],

            totalCount: [{ $count: "count" }],
          },
        },
      ]);

      const totalPayments = result.totalCount[0]?.count || 0;

      return res.status(200).json({
        success: true,
        message: "Passenger payment history fetched successfully.",
        data: result.payments,
        pagination: {
          currentPage: page,
          limit,
          totalPayments,
          totalPages: Math.ceil(totalPayments / limit),
          hasNextPage: page * limit < totalPayments,
          hasPrevPage: page > 1,
        },
      });
    } catch (error) {
      console.error("Passenger Payment History Error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to fetch passenger payment history.",
      });
    }
  }

  async getPaymentDetails(req, res) {
    try {
      const { bookingId } = req.params;
      const userId = req.user.id;

      if (!mongoose.Types.ObjectId.isValid(bookingId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking ID.",
        });
      }

      const payments = await Payment.aggregate([
        {
          $match: {
            bookingId: new mongoose.Types.ObjectId(bookingId),
            $or: [
              {
                passengerId: new mongoose.Types.ObjectId(userId),
              },
              {
                driverId: new mongoose.Types.ObjectId(userId),
              },
            ],
          },
        },
        {
          $lookup: {
            from: "rides",
            localField: "rideId",
            foreignField: "_id",
            as: "ride",
          },
        },
        {
          $unwind: {
            path: "$ride",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $project: {
            _id: 1,
            bookingId: 1,
            rideId: 1,
            passengerId: 1,
            driverId: 1,
            amount: 1,
            currency: 1,
            paymentMethod: 1,
            paymentStatus: 1,
            razorpayOrderId: 1,
            razorpayPaymentId: 1,
            paidAt: 1,
            createdAt: 1,
            updatedAt: 1,
            rideStatus: "$ride.status",
          },
        },
      ]);

      if (!payments.length) {
        return res.status(404).json({
          success: false,
          message: "Payment not found or you are not authorized.",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Payment details fetched successfully.",
        payment: payments[0],
      });
    } catch (error) {
      console.error("Get Payment Details Error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to fetch payment details.",
      });
    }
  }
}

module.exports = new PaymentController();
