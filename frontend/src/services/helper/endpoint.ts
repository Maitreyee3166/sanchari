export const endpoint = {
  auth: {
    register: "/auth/register",
    verifyEmail: "/auth/verify-email",
    resendOTP: "/auth/resend-otp",
    login: "/auth/login",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    logout: "/auth/logout",
    becomeDriver: "/user/become-driver",
  },

  admin: {
    user: {
      list: "/admin/user/all",
      status: "/admin/user/status",
      delete: "/admin/user/delete",
    },
    driver: {
      list: "/admin/driver/all",
      appliedUser: "/admin/driver/application",
      approve: "/admin/driver/verify",
    },

    booking: "/admin/bookings",
    dashboard: "/admin/dashboard/stats",
  },

  driver: {
    isAvailable: "/driver/availability",
    dashboard: "/driver/dashboard"
  },

  ride: {
    admin: "/admin/ride",
    driver: {
      rideRequests: "/driver/ride/ride-requests",
      acceptRequest: "/driver/ride/accept-request",
      rejectRequest: "/driver/ride/reject-request",
      activeRide: "/driver/ride/current-ride",
      completedRide: "/driver/ride/complete-ride",
      allRides: "/driver/ride/my-rides",
    },
    user: {
      search: "/ride/search",
      bookingRequest: "/ride/request/create",
      bookingRide: "/ride/my-bookings",
      currentRide: "/ride/current-ride",
    },
  },

  payment: {
    user: {
      orderCreate: "/payment/create-order",
      paymentVerify: "/payment/verify",
      // paymentHistory: "/payment/passenger/history",
      coupon: "/coupons",
      getMyScratchCards: "/payment/scratch-cards",
      claimScratchCard: "/payment/scratch-card",
      earnedCoins: "/payment/earned-coins",
    },

    driver: {
      driverHistory: "/payment/driver/history",
      earnings: "/driver/payment/earnings",
    },

    admin: "/admin/payment/all",
  },

  review: {
    user: "/reviews/create" ,
    driver: "/driver/review" ,
    admin: "/admin/review/all" ,
  },

  chat: {
    create: "/chat/create",
    getall: "/chat",
    messageRead: "/chat",
    message: "/chat",
    messageSend: "/chat",
    markRead: "/chat"
  }

};
