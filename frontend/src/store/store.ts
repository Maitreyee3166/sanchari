import {configureStore} from "@reduxjs/toolkit"
import globalReducer from "./slice/global.slice";
import authReducer from "./slice/auth.slice"
import rideReducer from "./slice/ride.slice";
import adminReducer from "./slice/admin.slice";
import driverReducer from "./slice/driver.slice"
import bookingReducer from "./slice/booking.slice";
import notificationReducer from "./slice/notification.slice";
import paymentReducer from "./slice/payment.slice"

const store = configureStore({
    reducer : {
        global: globalReducer,
        auth: authReducer,
        ride: rideReducer,
        admin: adminReducer,
        driver: driverReducer,
        booking: bookingReducer,
        notification: notificationReducer,
        payment: paymentReducer
    }
})

export default store;
