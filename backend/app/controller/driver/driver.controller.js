const Booking = require("../../models/Booking");
const DriverAvailability = require("../../models/DriverAvailability");
const DriverApplication = require("../../models/DriverApplication");
const mongoose = require("mongoose");
const httpStatusCode = require("../../utils/httpStatusCode");
const User = require("../../models/User");
const RideRequest = require("../../models/RideRequest");
const Ride = require("../../models/Ride");
const Review = require("../../models/Review");

class DriverController {
  async updateAvailability(req, res) {
    try {
      // 1. Validate authenticated driver
      if (!req.user?.id || !mongoose.Types.ObjectId.isValid(req.user.id)) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized driver.",
        });
      }

      const driverId = new mongoose.Types.ObjectId(req.user.id);

      const { coordinates, totalSeats, isAvailable } = req.body;

      // 2. Validate availability status
      if (typeof isAvailable !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "Valid availability status is required.",
        });
      }

      // 3. Find all rides belonging to this driver.
      // Ride.driverId references the User model.
      const driverRideIds = await Ride.distinct("_id", {
        driverId,
      });

      // 4. Find a confirmed booking belonging to one of the driver's rides.
      // Booking does not directly contain driverId.
      const activeBooking = await Booking.findOne({
        rideId: { $in: driverRideIds },
        bookingStatus: "confirmed",
      }).select("_id rideId bookingStatus");

      // =====================================
      // DRIVER GOING OFFLINE
      // =====================================

      if (!isAvailable) {
        if (activeBooking) {
          return res.status(400).json({
            success: false,
            message:
              "You cannot go offline while you have a confirmed booking.",
          });
        }

        await DriverAvailability.deleteOne({ driverId });

        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "You are now offline.",
        });
      }

      // =====================================
      // DRIVER GOING ONLINE
      // =====================================

      // 5. Validate coordinates
      // GeoJSON coordinate order: [longitude, latitude].
      if (
        !Array.isArray(coordinates) ||
        coordinates.length !== 2 ||
        !coordinates.every(
          (value) => typeof value === "number" && Number.isFinite(value),
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Coordinates must contain valid longitude and latitude.",
        });
      }

      const [longitude, latitude] = coordinates;

      if (
        longitude < -180 ||
        longitude > 180 ||
        latitude < -90 ||
        latitude > 90
      ) {
        return res.status(400).json({
          success: false,
          message: "Longitude or latitude is outside the valid range.",
        });
      }

      // 6. Validate passenger seats
      const seats = Number(totalSeats);

      if (!Number.isInteger(seats) || seats < 1 || seats > 6) {
        return res.status(400).json({
          success: false,
          message: "Valid total seats between 1 and 6 are required.",
        });
      }

      // 7. Prepare GeoJSON current location
      const currentLocation = {
        type: "Point",
        coordinates: [longitude, latitude],
      };

      console.log("DRIVER LOCATION RECEIVED:", {
        driverId: driverId.toString(),
        longitude,
        latitude,
        coordinates,
      });

      // 8. Create or update driver availability
      const availability = await DriverAvailability.findOneAndUpdate(
        { driverId },
        {
          $set: {
            currentLocation,
            totalSeats: seats,
            isAvailable: !activeBooking,
            status: activeBooking ? "onRide" : "available",
            lastActiveAt: new Date(),
          },
          $setOnInsert: {
            onlineSince: new Date(),
          },
        },
        {
          new: true,
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        },
      );

      console.log("DRIVER LOCATION SAVED:", {
        driverId: driverId.toString(),
        coordinates: availability.currentLocation.coordinates,
        isAvailable: availability.isAvailable,
        lastActiveAt: availability.lastActiveAt,
      });

      // 9. Send success response
      return res.status(httpStatusCode.OK).json({
        success: true,
        message: activeBooking
          ? "Location updated. You have a confirmed booking."
          : "You are now available for ride requests.",
        data: availability,
      });
    } catch (error) {
      console.error("Driver availability error:", error);

      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Failed to update driver availability.",
        error:
          process.env.NODE_ENV === "development" ? error.message : undefined,
      });
    }
  }

  async driverDashboard(req, res) {
    console.log("====================================");
    console.log("DRIVER DASHBOARD CONTROLLER CALLED");
    console.log("Authenticated Driver:", req.user?.id);
    console.log("====================================");

    try {
      // -----------------------------------
      // 1. VALIDATE DRIVER ID
      // -----------------------------------

      if (!req.user?.id || !mongoose.Types.ObjectId.isValid(req.user.id)) {
        console.error("Invalid driver authentication:", req.user);

        return res.status(401).json({
          success: false,
          message: "Invalid driver authentication.",
        });
      }

      const driverId = new mongoose.Types.ObjectId(req.user.id);

      console.log("Driver ID:", String(driverId));

      // -----------------------------------
      // 2. DRIVER PROFILE + APPLICATION
      // -----------------------------------

      const driverData = await User.aggregate([
        {
          $match: {
            _id: driverId,
          },
        },

        // Join complete DriverApplication document.
        {
          $lookup: {
            from: DriverApplication.collection.name,

            let: {
              currentUserId: "$_id",
            },

            pipeline: [
              {
                $match: {
                  $expr: {
                    $eq: [
                      {
                        $convert: {
                          input: "$userId",
                          to: "string",
                          onError: "",
                          onNull: "",
                        },
                      },
                      {
                        $toString: "$$currentUserId",
                      },
                    ],
                  },
                },
              },

              // Get the latest application if multiple exist.
              {
                $sort: {
                  createdAt: -1,
                },
              },

              {
                $limit: 1,
              },
            ],

            as: "driverApplication",
          },
        },

        // Convert application array into a single object.
        {
          $unwind: {
            path: "$driverApplication",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Return complete application including vehicle details.
        {
          $project: {
            name: 1,
            email: 1,
            profileImage: 1,
            isVerified: 1,
            role: 1,

            driverApplication: 1,
          },
        },
      ]);

      const driver = driverData[0] || null;

      if (!driver) {
        console.error("Driver profile not found:", driverId);

        return res.status(404).json({
          success: false,
          message: "Driver profile not found.",
        });
      }

      console.log("Driver profile fetched:", driver.name);

      console.log(
        "Driver application found:",
        Boolean(driver.driverApplication),
      );

      if (driver.driverApplication) {
        console.log("Driver application ID:", driver.driverApplication._id);

        console.log(
          "Driver application details:",
          JSON.stringify(driver.driverApplication, null, 2),
        );
      } else {
        console.warn("No driver application found for:", String(driverId));
      }

      // -----------------------------------
      // 3. RIDES + BOOKINGS + PASSENGERS
      // -----------------------------------

      const rides = await Ride.aggregate([
        {
          $match: {
            driverId: driverId,
          },
        },

        {
          $sort: {
            createdAt: -1,
          },
        },

        {
          $lookup: {
            from: Booking.collection.name,

            let: {
              rideId: "$_id",
            },

            pipeline: [
              {
                $match: {
                  $expr: {
                    $eq: ["$rideId", "$$rideId"],
                  },
                },
              },

              {
                $sort: {
                  createdAt: -1,
                },
              },

              // Join passenger information.
              {
                $lookup: {
                  from: User.collection.name,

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
                  _id: 0,

                  bookingId: "$_id",
                  seatsBooked: 1,
                  fare: 1,

                  status: "$bookingStatus",

                  confirmedAt: 1,

                  passenger: {
                    _id: "$passenger._id",
                    name: "$passenger.name",
                    email: "$passenger.email",
                    profileImage: "$passenger.profileImage",
                  },
                },
              },
            ],

            as: "bookings",
          },
        },
      ]);

      console.log("Total rides fetched:", rides.length);

      // -----------------------------------
      // 4. BOOKING STATISTICS
      // -----------------------------------

      const allBookings = rides.flatMap((ride) => ride.bookings || []);

      const completedBookings = allBookings.filter(
        (booking) => booking.status === "completed",
      );

      const confirmedBookings = allBookings.filter(
        (booking) => booking.status === "confirmed",
      );

      // -----------------------------------
      // 5. TOTAL EARNINGS
      // -----------------------------------

      const totalEarnings = completedBookings.reduce((total, booking) => {
        return total + Number(booking.fare || 0);
      }, 0);

      // -----------------------------------
      // 6. AVERAGE RATING
      // -----------------------------------

      const ratingData = await Review.aggregate([
        {
          $match: {
            revieweeId: driverId,
          },
        },

        {
          $group: {
            _id: null,

            averageRating: {
              $avg: "$rating",
            },

            totalReviews: {
              $sum: 1,
            },
          },
        },
      ]);

      const averageRating = ratingData[0]?.averageRating || 0;

      const totalReviews = ratingData[0]?.totalReviews || 0;

      // -----------------------------------
      // 7. WEEKLY EARNINGS
      // -----------------------------------

      const sevenDaysAgo = new Date();

      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

      sevenDaysAgo.setHours(0, 0, 0, 0);

      const weeklyEarnings = await Booking.aggregate([
        {
          $lookup: {
            from: Ride.collection.name,

            localField: "rideId",
            foreignField: "_id",

            as: "ride",
          },
        },

        {
          $unwind: "$ride",
        },

        {
          $match: {
            "ride.driverId": driverId,

            bookingStatus: "completed",

            confirmedAt: {
              $gte: sevenDaysAgo,
            },
          },
        },

        {
          $group: {
            _id: {
              $dateToString: {
                format: "%Y-%m-%d",
                date: "$confirmedAt",
              },
            },

            earnings: {
              $sum: {
                $convert: {
                  input: "$fare",
                  to: "double",
                  onError: 0,
                  onNull: 0,
                },
              },
            },
          },
        },

        {
          $sort: {
            _id: 1,
          },
        },
      ]);

      // -----------------------------------
      // 8. MONTHLY EARNINGS
      // -----------------------------------

      const now = new Date();

      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

      const previousMonthStart = new Date(
        now.getFullYear(),
        now.getMonth() - 1,
        1,
      );

      const monthlyData = await Booking.aggregate([
        {
          $lookup: {
            from: Ride.collection.name,

            localField: "rideId",
            foreignField: "_id",

            as: "ride",
          },
        },

        {
          $unwind: "$ride",
        },

        {
          $match: {
            "ride.driverId": driverId,

            bookingStatus: "completed",

            confirmedAt: {
              $gte: previousMonthStart,
            },
          },
        },

        {
          $group: {
            _id: {
              $cond: [
                {
                  $gte: ["$confirmedAt", monthStart],
                },
                "currentMonth",
                "previousMonth",
              ],
            },

            earnings: {
              $sum: {
                $convert: {
                  input: "$fare",
                  to: "double",
                  onError: 0,
                  onNull: 0,
                },
              },
            },
          },
        },
      ]);

      const monthlyEarnings =
        monthlyData.find((item) => item._id === "currentMonth")?.earnings || 0;

      const previousMonthEarnings =
        monthlyData.find((item) => item._id === "previousMonth")?.earnings || 0;

      // -----------------------------------
      // 9. FINAL RESPONSE
      // -----------------------------------

      console.log("Driver dashboard calculations completed.");

      return res.status(200).json({
        success: true,

        message: "Driver dashboard fetched successfully",

        // User details + complete DriverApplication.
        profile: driver,

        dashboard: {
          totalEarnings,

          completedRides: completedBookings.length,

          upcomingRides: confirmedBookings.length,

          averageRating: Number(averageRating.toFixed(1)),

          totalReviews,

          monthlyEarnings,

          previousMonthEarnings,
        },

        weeklyEarnings,

        rides,
      });
    } catch (error) {
      console.error("Driver Dashboard Error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch driver dashboard",
        error: error.message,
      });
    }
  }
}

module.exports = new DriverController();
