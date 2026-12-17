import {configureStore} from "@reduxjs/toolkit"
import globalReducer from "./slice/global.slice";
import authReducer from "./slice/auth.slice"
import rideReducer from "./slice/ride.slice";
import adminReducer from "./slice/admin.slice";
import driverReducer from "./slice/driver.slice"
import bookingReducer from "./slice/booking.slice";
import notificationReducer from "./slice/notification.slice";
import paymentReducer from "./slice/payment.slice"
import reviewReducer from "./slice/review.slice"
import scratchCardReducer from "./slice/scratchCard.slice"
import earningsReducer from "./slice/earnings.slice";
import adminPaymentReducer from "./slice/adminPayment.slice";
import adminRideReducer from "./slice/adminRide.slice";
import adminBookingReducer from "./slice/adminBooking.slice";
import adminDashboardReducer from "./slice/adminDashboard.slice";
import driverDashboardReducer from "./slice/driverdashboard.slice";
import chatReducer from "./slice/chat.slice";

const store = configureStore({
    reducer : {
        global: globalReducer,
        auth: authReducer,
        ride: rideReducer,
        admin: adminReducer,
        driver: driverReducer,
        booking: bookingReducer,
        notification: notificationReducer,
        payment: paymentReducer,
        review: reviewReducer,
        scratchCard: scratchCardReducer,
        earnings: earningsReducer,
        adminPayment: adminPaymentReducer,
        adminRide: adminRideReducer,
        adminBooking: adminBookingReducer,
        adminDashboard: adminDashboardReducer,
        driverdashboard: driverDashboardReducer,
        chat: chatReducer,
    }
})

export default store;
