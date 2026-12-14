// export const endpoint = {
//   auth: {
//     register: "/api/auth/register",
//     verifyEmail: "/api/auth/verify-email",
//     resendOTP: "/api/auth/resend-otp",
//     login: "/api/auth/login",
//     forgotPassword: "/api/auth/forgot-password",
//     resetPassword: "/api/auth/reset-password",
//     logout: "/api/auth/logout",
//     becomeDriver: "/api/user/become-driver",
//   },
//   admin: {
//     user: {
//       list: "/api/admin/user/all",
//       status: "/api/admin/user/status",
//       delete: "/api/admin/user/delete",
//     },
//     driver: {
//       list: "/api/admin/driver/all",
//       appliedUser: "/api/admin/driver/application",
//       approve: "/api/admin/driver/verify",
//     },
//     ride: "/api/admin/rides",
//     booking: "/api/admin/bookings",
//     dashboard: "/api/admin/dashboard/stats"
//   },
//   user: {
//     search: "/api/ride/search",
//     bookingRequest: "/api/ride/requests",
//     bookingRide: "/api/ride/my-bookings",
//     currentRide: "/api/ride/current-ride",
//   },
//   driver: {
//     isAvailable: "/api/drivers/availability",
//     rideRequests: "/api/drivers/ride-requests",
//     acceptRequest: "/api/ride/accept-request",
//     rejectRequest: "/api/ride/reject-request",
//     activeRide: "/api/drivers/active-ride",
//     completedRide: "/api/drivers/complete-ride",
//     allRides: "/api/drivers/my-rides",
//   },
//   payment: {
//     user: {
//       orderCreate: "/api/payment/create-order",
//       paymentVerify: "/api/payment/verify",
//       paymentHistory: "/api/payment/passenger/history",
//       coupon: "/api/coupons",
//     },
//     driver: {
//       driverHistory: "/api/payment/driver/history",
//       earnings: "/api/payment/driver/earnings"
//     },

//     admin: "/api/payment/admin/all"
//   },
//   review: {
//     user: { createReview: "/api/reviews/create" },
//     driver: { allReviews: "/api/reviews/driver" },
//     admin: {allReviews: "/api/reviews/admin/all"}
//   },
//   scratchCard: {
//     user: {
//       getMyScratchCards: "/api/payment/scratch-cards",
//       claimScratchCard: "/api/payment/scratch-card",
//       earnedCoins: "/api/payment/earned-coins",
//     },
//   },
// };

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

};
