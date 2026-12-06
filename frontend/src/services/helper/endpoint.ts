export const endpoint = {
  auth: {
    register: "/api/auth/register",
    verifyEmail: "/api/auth/verify-email",
    resendOTP: "/api/auth/resend-otp",
    login: "/api/auth/login",
    forgotPassword: "/api/auth/forgot-password",
    resetPassword: "/api/auth/reset-password",
    logout: "/api/auth/logout",
    becomeDriver: "/api/user/become-driver"
  },
  admin: {
    user: {
      list: "/api/admin/user/all",
      status: "/api/admin/user/status",
      delete: "/api/admin/user/delete"
    },
    driver: {
      list: "/api/admin/driver/all",
      appliedUser: "/api/admin/driver/application",
      approve: "/api/admin/driver/verify"
    }
  },
  user: {
    search: "/api/ride/search",
    bookingRequest: "/api/ride/requests",
    bookingRide: "/api/ride/my-bookings"
  },
  driver: {
    isAvailable: "/api/drivers/availability",
    rideRequests: "/api/drivers/ride-requests",
    acceptRequest: "/api/ride/accept-request",
    rejectRequest: "/api/ride/reject-request",
    activeRide: "/api/drivers/active-ride",
    completedRide: "/api/drivers/complete-ride"
  },
  payment: {
    user: {
      orderCreate: "/api/payment/create-order",
      paymentVerify: "/api/payment/verify",
      paymentHistory: "/api/payment/passenger/history"

    },
    driver: {
      driverHistory: "/api/payment/driver/history"
    }
  }
};
