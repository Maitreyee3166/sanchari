const express = require('express');

const authRouter = require('./auth/auth.route');
const userRouter = require('./user/user.route');
// const rideRoutes = require("./user/ride.route");
const rideRoutes = require("./ride/rideRequest.routes");
const RouteRoutes = require("./ride/route.routes");
const driverRoutes = require("./ride/driverAvailability.routes");
const admindriverRoutes = require("./admin/driver.route")
const adminuserRoutes = require("./admin/user.route")
const paymentRoutes = require("./payment/payment.route");

const router = express.Router();


router.use('/auth', authRouter);

router.use('/user', userRouter);

router.use("/ride", rideRoutes);

router.use('/route', RouteRoutes);

router.use("/drivers", driverRoutes);

router.use("/admin/driver", admindriverRoutes);

router.use("/admin/user", adminuserRoutes);

router.use("/payment", paymentRoutes);

module.exports = router;