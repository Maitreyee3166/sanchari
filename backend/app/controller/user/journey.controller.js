const mongoose = require("mongoose");

const JourneyRequest = require("../../models/JourneyRequest");
const DriverAvailability = require("../../models/DriverAvailability");
const Ride = require("../../models/Ride");
const Booking = require("../../models/Booking");
const { default: axios } = require("axios");
const httpStatusCode = require("../../utils/httpStatusCode");

const EARTH_RADIUS_KM = 6371;
// const SEARCH_RADIUS_METERS = 10000;
const SEARCH_RADIUS_METERS = 100000;
const ONE_HOUR = 60 * 60 * 1000;

const isValidCoordinates = (coordinates) => {
  return (
    Array.isArray(coordinates) &&
    coordinates.length === 2 &&
    coordinates.every(
      (value) => typeof value === "number" && Number.isFinite(value),
    ) &&
    coordinates[0] >= -180 &&
    coordinates[0] <= 180 &&
    coordinates[1] >= -90 &&
    coordinates[1] <= 90
  );
};

const calculateDistanceKm = (coordinates1, coordinates2) => {
  const toRadians = (degree) => (degree * Math.PI) / 180;

  const [longitude1, latitude1] = coordinates1;
  const [longitude2, latitude2] = coordinates2;

  const latitudeDifference = toRadians(latitude2 - latitude1);
  const longitudeDifference = toRadians(longitude2 - longitude1);

  const a =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(toRadians(latitude1)) *
    Math.cos(toRadians(latitude2)) *
    Math.sin(longitudeDifference / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const journeyController = {
  // Create passenger journey request
  // async createJourneyRequest(req, res) {
  //   try {
  //     const passengerId = req.user.id;

  //     const {
  //       pickupLocation,
  //       dropLocation,
  //       departureTime,
  //       seatsRequired = 1,
  //       vehicleType = "any",
  //     } = req.body;

  //     if (
  //       !pickupLocation?.address ||
  //       !dropLocation?.address ||
  //       !isValidCoordinates(pickupLocation?.coordinates) ||
  //       !isValidCoordinates(dropLocation?.coordinates) ||
  //       !departureTime
  //     ) {
  //       return res.status(400).json({
  //         status: false,
  //         message: "Valid pickup, destination and departure time are required.",
  //       });
  //     }

  //     const departure = new Date(departureTime);

  //     if (Number.isNaN(departure.getTime()) || departure <= new Date()) {
  //       return res.status(400).json({
  //         status: false,
  //         message: "Departure time must be in the future.",
  //       });
  //     }

  //     if (!Number.isInteger(Number(seatsRequired)) || Number(seatsRequired) < 1) {
  //       return res.status(400).json({
  //         status: false,
  //         message: "At least one seat is required.",
  //       });
  //     }

  //     const journey = await JourneyRequest.create({
  //       passengerId,
  //       pickupLocation,
  //       dropLocation,
  //       departureTime: departure,
  //       seatsRequired: Number(seatsRequired),
  //       vehicleType,
  //     });

  //     return res.status(201).json({
  //       status: true,
  //       message: "Journey request created successfully.",
  //       data: journey,
  //     });
  //   } catch (error) {
  //     console.error("Create journey error:", error);

  //     return res.status(500).json({
  //       status: false,
  //       message: "Failed to create journey request.",
  //     });
  //   }
  // },

  // Search RouteMates and nearby drivers

  async searchJourneys(req, res) {
    try {
      // 1. Validate passenger
      if (!mongoose.Types.ObjectId.isValid(req.user.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid passenger ID.",
        });
      }

      const passengerId = new mongoose.Types.ObjectId(req.user.id);

      // 2. Request data
      const {
        pickupCoordinates,
        dropCoordinates,
        departureTime,
        vehicleType = "any",
        seatsRequired = 1,
      } = req.body;

      // 3. Validate coordinates
      if (!isValidCoordinates(pickupCoordinates)) {
        return res.status(400).json({
          success: false,
          message: "Valid pickup coordinates are required.",
        });
      }

      if (!isValidCoordinates(dropCoordinates)) {
        return res.status(400).json({
          success: false,
          message: "Valid drop coordinates are required.",
        });
      }

      // 4. Validate departure time
      if (!departureTime) {
        return res.status(400).json({
          success: false,
          message: "Departure time is required.",
        });
      }

      const departure = new Date(departureTime);

      if (Number.isNaN(departure.getTime())) {
        return res.status(400).json({
          success: false,
          message: "Invalid departure time.",
        });
      }

      // 5. Validate seats
      const seats = Number(seatsRequired);

      if (!Number.isInteger(seats) || seats < 1) {
        return res.status(400).json({
          success: false,
          message: "Seats required must be a positive integer.",
        });
      }

      // =========================================
      // CONVERT COORDINATES INTO ADDRESSES
      // =========================================

      const getAddress = async (coordinates) => {
        try {
          const [longitude, latitude] = coordinates;

          const response = await axios.get(
            "https://nominatim.openstreetmap.org/reverse",
            {
              params: {
                lat: latitude,
                lon: longitude,
                format: "json",
              },
              headers: {
                "User-Agent":
                  "SanchariRideApp/1.0 (contact: maitreyeesamanta56@gmail.com",
              },
              timeout: 10000,
            },
          );

          return response.data.display_name || "Location unavailable";
        } catch (error) {
          console.error(
            "Reverse geocoding error:",
            error.response?.data || error.message,
          );

          return "Location unavailable";
        }
      };

      const [pickupAddress, dropAddress] = await Promise.all([
        getAddress(pickupCoordinates),
        getAddress(dropCoordinates),
      ]);

      // 6. Departure window: same UTC day, within +/- 1 hour
      const dayStart = new Date(departure);
      dayStart.setUTCHours(0, 0, 0, 0);

      const dayEnd = new Date(departure);
      dayEnd.setUTCHours(23, 59, 59, 999);

      const startTime = new Date(
        Math.max(departure.getTime() - ONE_HOUR, dayStart.getTime()),
      );

      const endTime = new Date(
        Math.min(departure.getTime() + ONE_HOUR, dayEnd.getTime()),
      );

      const calculateFare = (distanceInKm) => {
        const BASE_FARE = 50;
        const RATE_PER_KM = 10;

        return Math.ceil(BASE_FARE + distanceInKm * RATE_PER_KM);
      };

      const calculateDistance = (coordinates1, coordinates2) => {
        const [lon1, lat1] = coordinates1;
        const [lon2, lat2] = coordinates2;

        const toRad = (value) => (value * Math.PI) / 180;

        const R = 6371;

        const dLat = toRad(lat2 - lat1);
        const dLon = toRad(lon2 - lon1);

        const a =
          Math.sin(dLat / 2) ** 2 +
          Math.cos(toRad(lat1)) *
          Math.cos(toRad(lat2)) *
          Math.sin(dLon / 2) ** 2;

        return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      };

      const distanceInKm = calculateDistance(
        pickupCoordinates,
        dropCoordinates,
      );

      const estimatedFare = calculateFare(distanceInKm);

      const totalFare = estimatedFare * seats;

      const discountedFarePerSeat = Math.ceil(estimatedFare * 0.94);

      const totalDiscountedFare = discountedFarePerSeat * seats;

      // 7. Vehicle filter
      const vehicleFilter = vehicleType !== "any" ? { vehicleType } : {};

      // =========================================
      // A. MATCHING SCHEDULED RIDES
      // =========================================

      const matchingRidesRaw = await Ride.aggregate([
        {
          $geoNear: {
            near: {
              type: "Point",
              coordinates: pickupCoordinates,
            },
            key: "pickupLocation",
            distanceField: "pickupDistance",
            maxDistance: SEARCH_RADIUS_METERS,
            spherical: true,
            query: {
              driverId: { $ne: passengerId },
              status: "scheduled",
              availableSeats: { $gte: seats },
              departureTime: {
                $gte: startTime,
                $lte: endTime,
              },
              ...vehicleFilter,
            },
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
          $unwind: "$driver",
        },
        {
          $lookup: {
            from: Booking.collection.name,
            let: { rideId: "$_id" },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $and: [
                      { $eq: ["$rideId", "$$rideId"] },
                      { $eq: ["$bookingStatus", "confirmed"] },
                    ],
                  },
                },
              },
              {
                $group: {
                  _id: null,
                  bookingCount: { $sum: 1 },
                  seatsBooked: { $sum: "$seatsBooked" },
                },
              },
            ],
            as: "bookingSummary",
          },
        },
        {
          $addFields: {
            confirmedBookings: {
              $ifNull: [
                { $arrayElemAt: ["$bookingSummary.bookingCount", 0] },
                0,
              ],
            },
            bookedSeats: {
              $ifNull: [
                { $arrayElemAt: ["$bookingSummary.seatsBooked", 0] },
                0,
              ],
            },
          },
        },
        {
          $project: {
            driverId: 1,
            journeyRequestId: 1,
            pickupLocation: 1,
            dropLocation: 1,
            routePath: 1,
            departureTime: 1,
            estimatedDurationMinutes: 1,
            vehicleType: 1,
            vehicleNumber: 1,
            vehicleModel: 1,
            totalPassengerSeats: 1,
            availableSeats: 1,
            pricePerSeat: 1,
            status: 1,
            pickupDistance: 1,
            confirmedBookings: 1,
            bookedSeats: 1,
            driver: {
              _id: "$driver._id",
              name: "$driver.name",
              profileImage: "$driver.profileImage",
            },
          },
        },
      ]);

      // Destination proximity filter
      const matchingRides = matchingRidesRaw.filter((ride) => {
        if (!ride.dropLocation?.coordinates) return false;

        const distance = calculateDistanceKm(
          dropCoordinates,
          ride.dropLocation.coordinates,
        );

        ride.dropDistance = distance * 1000;

        return distance <= 10;
      });

      // =========================================
      // B. NEARBY AVAILABLE DRIVERS
      // =========================================

      const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

      const nearbyDrivers = await DriverAvailability.aggregate([
        {
          $geoNear: {
            near: {
              type: "Point",
              coordinates: pickupCoordinates,
            },
            key: "currentLocation",
            distanceField: "distance",
            maxDistance: SEARCH_RADIUS_METERS,
            spherical: true,
            query: {
              driverId: { $ne: passengerId },
              isAvailable: true,
              totalSeats: { $gte: seats },
              lastActiveAt: { $gte: thirtyMinutesAgo },
            },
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
          $unwind: "$driver",
        },
        {
          $lookup: {
            from: "driverapplications",
            localField: "driverId",
            foreignField: "userId",
            as: "driverApplication",
          },
        },
        {
          $unwind: "$driverApplication",
        },
        // {
        //   $lookup: {
        //     from: "DriverApplication",
        //     localField: "driverId",
        //     foreignField: "driverId",
        //     as: "driverApplication",
        //   },
        // },
        // {
        //   $project: {
        //     driverId: 1,
        //     currentLocation: 1,
        //     totalSeats: 1,
        //     isAvailable: 1,
        //     lastActiveAt: 1,
        //     distance: 1,
        //     driver: {
        //       _id: "$driver._id",
        //       name: "$driver.name",
        //       profileImage: "$driver.profileImage",
        //     },
        //   },
        // },
      ]);

      // =========================================
      // C. FINAL RESPONSE
      // =========================================

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Journey search completed successfully.",

        data: {
          matchingRides,
          nearbyDrivers,
        },

        counts: {
          matchingRides: matchingRides.length,
          nearbyDrivers: nearbyDrivers.length,
          total: matchingRides.length + nearbyDrivers.length,
        },

        searchCriteria: {
          pickupCoordinates,
          dropCoordinates,
          pickupAddress,
          dropAddress,
          departureTime: departure,
          startTime,
          endTime,
          vehicleType,
          seatsRequired: seats,
          totalFare,
          totalDiscountedFare
        },
      });
    } catch (error) {
      console.error("Search journeys error:", error);

      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Failed to search journeys.",
        error: error.message,
      });
    }
  },
};

module.exports = journeyController;
