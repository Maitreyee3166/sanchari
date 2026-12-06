const mongoose = require("mongoose");
const Booking = require("../../models/Booking");
const Payment = require("../../models/Payment");
const razorpay = require("../../config/razorpay");
const crypto = require("crypto");

class PaymentController {
  async createPaymentOrder(req, res) {
    try {
      const { bookingId } = req.params;
      const passengerId = req.user.id;

      // 1. Validate booking ID
      if (!mongoose.Types.ObjectId.isValid(bookingId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking ID.",
        });
      }

      // 2. Find booking and its ride using aggregation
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
        {
          $unwind: "$ride",
        },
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

      // 5. Check existing payment
      const existingPayment = await Payment.findOne({
        bookingId: booking._id,
      });

      if (existingPayment && existingPayment.paymentMethod !== "online") {
  return res.status(409).json({
    success: false,
    message: "Cash payment has already been selected for this booking.",
  });
}

      if (existingPayment?.paymentStatus === "paid") {
        return res.status(409).json({
          success: false,
          message: "Payment has already been completed.",
        });
      }

      // 6. Reuse an existing order if payment is still processing
      if (
  existingPayment &&
  existingPayment.paymentStatus === "processing" &&
  existingPayment.razorpayOrderId
) {
        return res.status(200).json({
          success: true,
          message: "Existing payment order retrieved.",
          key: process.env.RAZORPAY_KEY_ID,
          orderId: existingPayment.razorpayOrderId,
          amount: Math.round(booking.fare * 100),
          currency: "INR",
          bookingId: booking._id,
        });
      }

      // 7. Validate fare
      const amount = Math.round(Number(booking.fare) * 100);

      if (!Number.isSafeInteger(amount) || amount <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking fare.",
        });
      }

      // 8. Create Razorpay order
      const razorpayOrder = await razorpay.orders.create({
        amount,
        currency: "INR",
        receipt: `booking_${booking._id}`,
        notes: {
          bookingId: booking._id.toString(),
          passengerId: passengerId.toString(),
          rideId: booking.rideId.toString(),
        },
      });

      // 9. Save payment details
      const payment = await Payment.findOneAndUpdate(
        { bookingId: booking._id },
        {
          $set: {
            rideId: booking.rideId,
            passengerId: booking.passengerId,
            driverId: booking.driverId,
            amount: booking.fare,
            currency: "INR",
            paymentMethod: "online",
            paymentStatus: "processing",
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

      // 10. Update booking payment status
      await Booking.updateOne(
        { _id: booking._id },
        {
          $set: {
            paymentStatus: "processing",
          },
        },
      );

      return res.status(201).json({
        success: true,
        message: "Payment order created successfully.",
        key: process.env.RAZORPAY_KEY_ID,
        orderId: payment.razorpayOrderId,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        bookingId: booking._id,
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

  async verifyPayment (req, res) {
  const session = await mongoose.startSession();

  try {
    const passengerId = req.user.id;

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    // 1. Validate request
    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification details are required.",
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
        message: "Payment order not found.",
      });
    }

    // 3. Prevent duplicate verification
    if (payment.paymentStatus === "paid") {
      return res.status(200).json({
        success: true,
        message: "Payment has already been verified.",
        paymentStatus: "paid",
        bookingId: payment.bookingId,
      });
    }

    // 4. Verify Razorpay signature
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const receivedBuffer = Buffer.from(
      razorpay_signature,
      "hex"
    );

    const generatedBuffer = Buffer.from(
      generatedSignature,
      "hex"
    );

    if (
      receivedBuffer.length !== generatedBuffer.length ||
      !crypto.timingSafeEqual(receivedBuffer, generatedBuffer)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature.",
      });
    }

    // 5. Fetch payment directly from Razorpay
    const razorpayPayment = await razorpay.payments.fetch(
      razorpay_payment_id
    );


if (razorpayPayment.status === "failed") {
  await Payment.findOneAndUpdate(
    {
      razorpayOrderId: razorpay_order_id,
      paymentStatus: "processing",
    },
    {
      $set: {
        paymentStatus: "failed",
        razorpayPaymentId: razorpay_payment_id,
      },
    }
  );

  await Booking.findOneAndUpdate(
    {
      _id: payment.bookingId,
      paymentStatus: "processing",
      bookingStatus: "confirmed",
    },
    {
      $set: {
        paymentStatus: "pending",
      },
    }
  );

  return res.status(400).json({
    success: false,
    message: "Payment failed. You can retry payment.",
    paymentStatus: "failed",
  });
}


    // 6. Verify payment details
    if (
      razorpayPayment.order_id !== razorpay_order_id ||
      razorpayPayment.amount !== Math.round(payment.amount * 100) ||
      razorpayPayment.currency !== payment.currency
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details do not match.",
      });
    }

    // Only captured payments are considered successful
    if (razorpayPayment.status !== "captured") {
      return res.status(400).json({
        success: false,
        message: `Payment is not captured. Current status: ${razorpayPayment.status}`,
      });
    }

    // 7. Update database atomically
    await session.withTransaction(async () => {
      const updatedPayment = await Payment.findOneAndUpdate(
        {
          _id: payment._id,
          paymentStatus: "processing",
          razorpayOrderId: razorpay_order_id,
        },
        {
          $set: {
            paymentStatus: "paid",
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
            paidAt: new Date(),
          },
        },
        {
          new: true,
          session,
        }
      );

      // Another request may have completed payment first
      if (!updatedPayment) {
        const latestPayment = await Payment.findById(payment._id)
          .session(session);

        if (latestPayment?.paymentStatus === "paid") {
          return;
        }

        throw new Error("Payment could not be updated.");
      }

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
            paidAt: new Date(),
          },
        },
        {
          new: true,
          session,
        }
      );

      if (!updatedBooking) {
        throw new Error("Booking could not be updated.");
      }
    });

    // 8. Fetch final payment information
    const finalPayment = await Payment.findById(payment._id);

    // 9. Notify passenger and driver
    const io = req.app.get("io");

    if (io) {
      io.to(`user:${payment.passengerId}`).emit(
        "paymentSuccessful",
        {
          bookingId: payment.bookingId,
          paymentId: payment._id,
          amount: payment.amount,
          paymentStatus: "paid",
          message: "Your payment was successful.",
        }
      );

      io.to(`user:${payment.driverId}`).emit(
        "passengerPaymentReceived",
        {
          bookingId: payment.bookingId,
          paymentId: payment._id,
          passengerId: payment.passengerId,
          amount: payment.amount,
          paymentStatus: "paid",
          message: "Passenger payment received successfully.",
        }
      );
    }

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully.",
      paymentStatus: finalPayment.paymentStatus,
      bookingStatus: "completed",
      bookingId: payment.bookingId,
      paymentId: payment._id,
      amount: payment.amount,
      paidAt: finalPayment.paidAt,
    });

  } catch (error) {
    console.error("Verify Payment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Payment verification failed.",
      error: error.message,
    });

  } finally {
    await session.endSession();
  }
};

 async getPassengerPaymentHistory (req, res) {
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

          totalCount: [
            { $count: "count" },
          ],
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
};

 async getDriverPaymentHistory (req, res) {
  try {
    const driverId = req.user.id;

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const driverObjectId = new mongoose.Types.ObjectId(driverId);

    const matchStage = {
      driverId: driverObjectId,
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

                passenger: {
                  _id: "$passenger._id",
                  name: "$passenger.name",
                  email: "$passenger.email",
                  phone: "$passenger.phone",
                },
              },
            },
          ],

          totalCount: [
            { $count: "count" },
          ],
        },
      },
    ]);

    const totalPayments = result.totalCount[0]?.count || 0;

    return res.status(200).json({
      success: true,
      message: "Driver payment history fetched successfully.",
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
    console.error("Driver Payment History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch driver payment history.",
    });
  }
};


 async getPaymentDetails (req, res) {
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
};


  async confirmCashPayment (req, res) {
  const session = await mongoose.startSession();

  try {
    const { bookingId } = req.params;
    const driverId = req.user.id;

    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    // Find booking and its ride using aggregation
    const bookingResult = await Booking.aggregate([
      {
        $match: {
          _id: new mongoose.Types.ObjectId(bookingId),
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
        $unwind: "$ride",
      },
      {
        $project: {
          passengerId: 1,
          rideId: 1,
          fare: 1,
          bookingStatus: 1,
          paymentStatus: 1,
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

    // Verify driver ownership
    if (booking.driverId.toString() !== driverId.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to confirm this payment.",
      });
    }

    // Verify ride completion
    if (booking.rideStatus !== "completed") {
      return res.status(400).json({
        success: false,
        message: "Cash payment can only be confirmed after ride completion.",
      });
    }

    if (booking.bookingStatus !== "confirmed") {
      return res.status(400).json({
        success: false,
        message: "Booking is not eligible for cash payment confirmation.",
      });
    }

    let updatedPayment;

    await session.withTransaction(async () => {
      // Only a pending cash payment can be confirmed
      updatedPayment = await Payment.findOneAndUpdate(
        {
          bookingId: booking._id,
          passengerId: booking.passengerId,
          driverId: booking.driverId,
          paymentMethod: "cash",
          paymentStatus: "pending",
        },
        {
          $set: {
            paymentStatus: "paid",
            paidAt: new Date(),
          },
        },
        {
          new: true,
          session,
        }
      );

      if (!updatedPayment) {
        throw new Error(
          "Pending cash payment not found or already processed."
        );
      }

      const updatedBooking = await Booking.findOneAndUpdate(
        {
          _id: booking._id,
          bookingStatus: "confirmed",
          paymentStatus: "pending",
        },
        {
          $set: {
            bookingStatus: "completed",
            paymentStatus: "paid",
            paidAt: new Date(),
          },
        },
        {
          new: true,
          session,
        }
      );

      if (!updatedBooking) {
        throw new Error("Booking payment status could not be updated.");
      }
    });

    // Notify both passenger and driver
    const io = req.app.get("io");

    if (io) {
      const notificationData = {
        bookingId: booking._id,
        paymentId: updatedPayment._id,
        amount: updatedPayment.amount,
        paymentMethod: "cash",
        paymentStatus: "paid",
        message: "Cash payment received successfully.",
      };

      io.to(`user:${booking.passengerId}`).emit(
        "paymentSuccessful",
        notificationData
      );

      io.to(`user:${booking.driverId}`).emit(
        "passengerPaymentReceived",
        notificationData
      );
    }

    return res.status(200).json({
      success: true,
      message: "Cash payment confirmed successfully.",
      paymentStatus: "paid",
      bookingStatus: "completed",
      paymentMethod: "cash",
      bookingId: booking._id,
      paymentId: updatedPayment._id,
      amount: updatedPayment.amount,
      paidAt: updatedPayment.paidAt,
    });

  } catch (error) {
    console.error("Cash Payment Confirmation Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to confirm cash payment.",
    });

  } finally {
    await session.endSession();
  }
};


}

module.exports = new PaymentController();
