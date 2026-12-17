const express = require('express');

const authRouter = require('./auth/auth.route');

const adminDriverRoutes = require("./admin/driver.route")
const adminUserRoutes = require("./admin/user.route")
const adminPaymentRoutes = require("./admin/payment.route");
const adminRideRoutes = require("./admin/ride.route");
const adminBookingsRoutes = require("./admin/booking.route");
const adminDashboardRoutes = require("./admin/dashboard.route");
const adminReviewRoutes = require("./admin/review.route");


const driverReviewRoutes = require("./driver/review.route");
const driverRoutes = require("./driver/driver.routes");
const driverPaymentRoutes = require("./driver/payment.route");
const driverRideRoutes = require("./driver/ride.route");


const userRouter = require('./user/user.route');
const paymentRoutes = require("./user/payment.route");
const reviewRoutes = require("./user/review.route");
const rideRoutes = require("./user/ride.route");


const chatRoutes = require("./chat/chat.route");

const router = express.Router();


router.use('/auth', authRouter);


// Admin

router.use("/admin/bookings", adminBookingsRoutes);
router.use("/admin/dashboard", adminDashboardRoutes);
router.use("/admin/driver", adminDriverRoutes);
router.use("/admin/payment", adminPaymentRoutes);
router.use("/admin/review", adminReviewRoutes);
router.use("/admin/ride", adminRideRoutes);
router.use("/admin/user", adminUserRoutes);


// Driver

router.use("/driver", driverRoutes);
router.use("/driver/payment", driverPaymentRoutes);
router.use("/driver/ride", driverRideRoutes);
router.use("/driver/review", driverReviewRoutes);


// User

router.use('/user', userRouter);
router.use("/ride", rideRoutes);
router.use("/payment", paymentRoutes);
router.use("/reviews", reviewRoutes);

// chat

router.use("/chat", chatRoutes);


module.exports = router;