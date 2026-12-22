const mongoose = require("mongoose");

const Ride = require("../../models/Ride");
const RideRequest = require("../../models/RideRequest");
const Booking = require("../../models/Booking");
const User = require("../../models/User");

const axios = require("axios");
const turf = require("@turf/turf");
const DriverAvailability = require("../../models/DriverAvailability");
const httpStatusCode = require("../../utils/httpStatusCode");

const calculateDistance = (pickup, drop) => {
  const [lon1, lat1] = pickup;
  const [lon2, lat2] = drop;

  const toRad = (value) => (value * Math.PI) / 180;

  const R = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const SEARCH_RADIUS_METERS = 10000;
// const SEARCH_RADIUS_METERS = 100000;

const ONE_HOUR = 60 * 60 * 1000;

const rideController = {
  async searchRide(req, res) {
    try {
      // 1. Validate passenger

      if (!req.user?.id || !mongoose.Types.ObjectId.isValid(req.user.id)) {
        return res.status(401).json({
          success: false,
          message: "Invalid passenger ID.",
        });
      }

      const passengerId = new mongoose.Types.ObjectId(req.user.id);

      // 2. Request body

      // const {
      //   pickupCoordinates,
      //   dropCoordinates,
      //   departureTime,
      //   vehicleType = "any",
      //   seatsRequired = 1,
      // } = req.body;

      const {
        pickupAddress: requestedPickupAddress,
        dropAddress: requestedDropAddress,
        pickupCoordinates,
        dropCoordinates,
        departureTime,
        vehicleType = "any",
        seatsRequired = 1,
      } = req.body;

      // Format: [longitude, latitude]

      const validateCoordinates = (coordinates) => {
        if (!Array.isArray(coordinates) || coordinates.length !== 2) {
          return false;
        }

        const [longitude, latitude] = coordinates;

        return (
          typeof longitude === "number" &&
          typeof latitude === "number" &&
          Number.isFinite(longitude) &&
          Number.isFinite(latitude) &&
          longitude >= -180 &&
          longitude <= 180 &&
          latitude >= -90 &&
          latitude <= 90
        );
      };

      if (!validateCoordinates(pickupCoordinates)) {
        return res.status(400).json({
          success: false,
          message: "Valid pickup coordinates are required.",
        });
      }

      if (!validateCoordinates(dropCoordinates)) {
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

      // Reverse geocoding

      // const getAddress = async (coordinates) => {
      //   try {
      //     const [longitude, latitude] = coordinates;

      //     const response = await axios.get(
      //       "https://nominatim.openstreetmap.org/reverse",
      //       {
      //         params: {
      //           lat: latitude,
      //           lon: longitude,
      //           format: "json",
      //         },
      //         headers: {
      //           "User-Agent": "SanchariRideApp/1.0",
      //         },
      //         timeout: 10000,
      //       }
      //     );

      //     return (
      //       response.data.display_name ||
      //       "Location unavailable"
      //     );
      //   } catch (error) {
      //     console.error(
      //       "Reverse geocoding error:",
      //       error.message
      //     );

      //     return "Location unavailable";
      //   }
      // };

      // const [pickupAddress, dropAddress] = await Promise.all([
      //   getAddress(pickupCoordinates),
      //   getAddress(dropCoordinates),
      // ]);

      // Use frontend addresses first; reverse geocode only as fallback.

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
                "User-Agent": "SanchariRideApp/1.0",
              },
              timeout: 10000,
            },
          );

          return response.data?.display_name || "Location unavailable";
        } catch (error) {
          console.error("Reverse geocoding error:", {
            message: error.message,
            status: error.response?.status,
            response: error.response?.data,
          });

          return "Location unavailable";
        }
      };

      const [pickupAddress, dropAddress] = await Promise.all([
        requestedPickupAddress?.trim()
          ? Promise.resolve(requestedPickupAddress.trim())
          : getAddress(pickupCoordinates),

        requestedDropAddress?.trim()
          ? Promise.resolve(requestedDropAddress.trim())
          : getAddress(dropCoordinates),
      ]);

      // Departure time window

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

      // Fare calculation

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

      // Vehicle filter

      const vehicleFilter = vehicleType !== "any" ? { vehicleType } : {};

      // Get OSRM road route

      const getRoadRoute = async (pickup, drop) => {
        const [pickupLng, pickupLat] = pickup;
        const [dropLng, dropLat] = drop;

        const url =
          `https://router.project-osrm.org/route/v1/driving/` +
          `${pickupLng},${pickupLat};${dropLng},${dropLat}`;

        const response = await axios.get(url, {
          params: {
            overview: "full",
            geometries: "geojson",
            steps: false,
          },
          timeout: 15000,
        });

        if (response.data.code !== "Ok" || !response.data.routes?.length) {
          throw new Error("Unable to generate road route.");
        }

        return response.data.routes[0].geometry.coordinates;
      };

      const passengerRouteCoordinates = await getRoadRoute(
        pickupCoordinates,
        dropCoordinates,
      );

      // Route overlap calculation

      const checkRouteOverlap = (
        existingRouteCoordinates,
        searchingRouteCoordinates,
        searchingPickup,
        searchingDrop,
      ) => {
        try {
          if (
            !Array.isArray(existingRouteCoordinates) ||
            existingRouteCoordinates.length < 2 ||
            !Array.isArray(searchingRouteCoordinates) ||
            searchingRouteCoordinates.length < 2
          ) {
            return {
              isMatch: false,
              reason: "Invalid route coordinates",
            };
          }

          const existingRoute = turf.lineString(existingRouteCoordinates);

          const searchingRoute = turf.lineString(searchingRouteCoordinates);

          const pickupPoint = turf.point(searchingPickup);
          const dropPoint = turf.point(searchingDrop);

          const MAX_DISTANCE_KM = 2;
          const MIN_OVERLAP_PERCENTAGE = 70;

          const nearestPickup = turf.nearestPointOnLine(
            existingRoute,
            pickupPoint,
            { units: "kilometers" },
          );

          const nearestDrop = turf.nearestPointOnLine(
            existingRoute,
            dropPoint,
            { units: "kilometers" },
          );

          const pickupDistance = nearestPickup.properties.dist;

          const dropDistance = nearestDrop.properties.dist;

          if (
            pickupDistance > MAX_DISTANCE_KM ||
            dropDistance > MAX_DISTANCE_KM
          ) {
            return {
              isMatch: false,
              reason: "Pickup or drop is too far from existing route",
              pickupDistance,
              dropDistance,
            };
          }

          // Check route direction
          if (
            nearestDrop.properties.location <= nearestPickup.properties.location
          ) {
            return {
              isMatch: false,
              reason: "Opposite route direction",
              pickupDistance,
              dropDistance,
            };
          }

          // Calculate overlap percentage
          const routeLength = turf.length(searchingRoute, {
            units: "kilometers",
          });

          let totalPoints = 0;
          let overlappingPoints = 0;

          const sampleInterval = 1;
          const totalSamples = Math.ceil(routeLength);

          for (let i = 0; i <= totalSamples; i++) {
            const distance = Math.min(i * sampleInterval, routeLength);

            const samplePoint = turf.along(searchingRoute, distance, {
              units: "kilometers",
            });

            const nearestPoint = turf.nearestPointOnLine(
              existingRoute,
              samplePoint,
              { units: "kilometers" },
            );

            totalPoints++;

            if (nearestPoint.properties.dist <= MAX_DISTANCE_KM) {
              overlappingPoints++;
            }
          }

          const overlapPercentage =
            totalPoints > 0 ? (overlappingPoints / totalPoints) * 100 : 0;

          return {
            isMatch: overlapPercentage >= MIN_OVERLAP_PERCENTAGE,
            overlapPercentage,
            pickupDistance,
            dropDistance,
          };
        } catch (error) {
          return {
            isMatch: false,
            reason: error.message,
          };
        }
      };

      // Find matching scheduled rides
      // Search center = manually selected pickup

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

        // Driver details
        {
          $lookup: {
            from: "users",
            localField: "driverId",
            foreignField: "_id",
            as: "driver",
          },
        },

        { $unwind: "$driver" },

        // Driver application
        {
          $lookup: {
            from: "driverapplications",
            localField: "driverId",
            foreignField: "userId",
            as: "driverApplication",
          },
        },

        { $unwind: "$driverApplication" },

        // Get driver's current GPS location
        {
          $lookup: {
            from: DriverAvailability.collection.name,
            localField: "driverId",
            foreignField: "driverId",
            as: "driverAvailability",
          },
        },

        {
          $unwind: {
            path: "$driverAvailability",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Confirmed booking summary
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
                {
                  $arrayElemAt: ["$bookingSummary.bookingCount", 0],
                },
                0,
              ],
            },

            bookedSeats: {
              $ifNull: [
                {
                  $arrayElemAt: ["$bookingSummary.seatsBooked", 0],
                },
                0,
              ],
            },
          },
        },

        // Booked passengers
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
                  _id: 1,
                  passengerId: 1,
                  seatsBooked: 1,
                  fare: 1,
                  bookingStatus: 1,
                  confirmedAt: 1,

                  passenger: {
                    _id: "$passenger._id",
                    name: "$passenger.name",
                    email: "$passenger.email",
                    phone: "$passenger.phone",
                    image: "$passenger.image",
                    role: "$passenger.role",
                    isVerified: "$passenger.isVerified",
                  },
                },
              },
            ],
            as: "bookedUsers",
          },
        },

        // Final projection
        {
          $project: {
            driverCurrentLocation: "$driverAvailability.currentLocation",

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
              email: "$driver.email",
              phone: "$driver.phone",
              image: "$driver.image",
              role: "$driver.role",
              isVerified: "$driver.isVerified",
            },

            bookedUsers: 1,

            driverApplication: {
              vehicleType: "$driverApplication.vehicleType",
              vehicleModel: "$driverApplication.vehicleModel",
              vehicleNumber: "$driverApplication.vehicleNumber",
            },
          },
        },
      ]);

      //  Check matching ride routes

      const matchingRideResults = await Promise.all(
        matchingRidesRaw.map(async (ride) => {
          try {
            let existingRouteCoordinates = ride.routePath?.coordinates;

            if (
              !Array.isArray(existingRouteCoordinates) ||
              existingRouteCoordinates.length < 2
            ) {
              existingRouteCoordinates = await getRoadRoute(
                ride.pickupLocation.coordinates,
                ride.dropLocation.coordinates,
              );
            }

            const overlap = checkRouteOverlap(
              existingRouteCoordinates,
              passengerRouteCoordinates,
              pickupCoordinates,
              dropCoordinates,
            );

            if (!overlap.isMatch) {
              return null;
            }

            return {
              ...ride,
              ...overlap,
            };
          } catch (error) {
            console.error(
              "Scheduled ride route error:",
              ride._id,
              error.message,
            );

            return null;
          }
        }),
      );

      const matchingRides = matchingRideResults.filter(Boolean);

      // Nearby available drivers

      const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

      // const nearbyDrivers = await DriverAvailability.aggregate([
      //   {
      //     $geoNear: {
      //       near: {
      //         type: "Point",
      //         coordinates: pickupCoordinates,
      //       },
      //       key: "currentLocation",
      //       distanceField: "distance",
      //       // maxDistance: SEARCH_RADIUS_METERS,
      //       spherical: true,

      //       query: {
      //         driverId: { $ne: passengerId },
      //         isAvailable: true,
      //         totalSeats: { $gte: seats },
      //         lastActiveAt: { $gte: thirtyMinutesAgo },
      //       },
      //     },
      //   },

      //   // Exclude drivers with an active ride
      //   {
      //     $lookup: {
      //       from: "rides",
      //       let: { driverId: "$driverId" },
      //       pipeline: [
      //         {
      //           $match: {
      //             $expr: {
      //               $and: [
      //                 { $eq: ["$driverId", "$$driverId"] },
      //                 {
      //                   $in: [
      //                     "$status",
      //                     ["scheduled", "ongoing"],
      //                   ],
      //                 },
      //               ],
      //             },
      //           },
      //         },
      //         { $limit: 1 },
      //       ],
      //       as: "activeRide",
      //     },
      //   },

      //   {
      //     $match: {
      //       activeRide: { $size: 0 },
      //     },
      //   },

      //   // Driver details
      //   {
      //     $lookup: {
      //       from: "users",
      //       localField: "driverId",
      //       foreignField: "_id",
      //       as: "driver",
      //     },
      //   },

      //   { $unwind: "$driver" },

      //   // Driver application
      //   {
      //     $lookup: {
      //       from: "driverapplications",
      //       localField: "driverId",
      //       foreignField: "userId",
      //       as: "driverApplication",
      //     },
      //   },

      //   { $unwind: "$driverApplication" },

      //   // Final projection
      //   {
      //     $project: {
      //       _id: 1,
      //       driverId: 1,

      //       // Actual driver GPS location from MongoDB
      //       currentLocation: 1,

      //       totalSeats: 1,
      //       distance: 1,
      //       lastActiveAt: 1,

      //       driver: {
      //         _id: "$driver._id",
      //         name: "$driver.name",
      //         image: "$driver.image",
      //         phone: "$driver.phone",
      //         isVerified: "$driver.isVerified",
      //       },

      //       driverApplication: {
      //         vehicleType: "$driverApplication.vehicleType",
      //         vehicleModel: "$driverApplication.vehicleModel",
      //         vehicleNumber: "$driverApplication.vehicleNumber",
      //       },
      //     },
      //   },
      // ]);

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

        // Exclude drivers with an active ride
        {
          $lookup: {
            from: "rides",
            let: { driverId: "$driverId" },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $and: [
                      { $eq: ["$driverId", "$$driverId"] },
                      {
                        $in: ["$status", ["scheduled", "ongoing"]],
                      },
                    ],
                  },
                },
              },
              { $limit: 1 },
            ],
            as: "activeRide",
          },
        },

        {
          $match: {
            activeRide: { $size: 0 },
          },
        },

        // Driver details
        {
          $lookup: {
            from: "users",
            localField: "driverId",
            foreignField: "_id",
            as: "driver",
          },
        },

        { $unwind: "$driver" },

        // Driver application
        {
          $lookup: {
            from: "driverapplications",
            localField: "driverId",
            foreignField: "userId",
            as: "driverApplication",
          },
        },

        { $unwind: "$driverApplication" },

        // Final projection
        {
          $project: {
            _id: 1,
            driverId: 1,

            // Actual driver GPS location from MongoDB
            currentLocation: 1,

            totalSeats: 1,
            distance: 1,
            lastActiveAt: 1,

            driver: {
              _id: "$driver._id",
              name: "$driver.name",
              image: "$driver.image",
              phone: "$driver.phone",
              isVerified: "$driver.isVerified",
            },

            driverApplication: {
              vehicleType: "$driverApplication.vehicleType",
              vehicleModel: "$driverApplication.vehicleModel",
              vehicleNumber: "$driverApplication.vehicleNumber",
            },
          },
        },
      ]);

      // ---------------------------------------------
      // 16. Debug results
      // ---------------------------------------------

      console.log("========== SEARCH RESULTS ==========");

      console.log({
        pickupCoordinates,
        dropCoordinates,
        nearbyDriversCount: nearbyDrivers.length,
        matchingRidesCount: matchingRides.length,
        nearbyDrivers,
      });

      nearbyDrivers.forEach((driver, index) => {
        console.log(`Nearby driver ${index + 1}:`, {
          name: driver.driver?.name,
          coordinates: driver.currentLocation?.coordinates,
          distanceKm: (driver.distance / 1000).toFixed(2),
        });
      });

      matchingRides.forEach((ride, index) => {
        console.log(`Matching ride ${index + 1}:`, {
          driver: ride.driver?.name,
          driverCurrentLocation:
            ride.driverCurrentLocation?.coordinates || null,
        });
      });

      // ---------------------------------------------
      // 17. Final response
      // ---------------------------------------------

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
          estimatedFare,
          totalFare,
          totalDiscountedFare,
        },
      });
    } catch (error) {
      console.error("Search journeys error:", error);

      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: "Failed to search journeys.",
        error:
          process.env.NODE_ENV === "development" ? error.message : undefined,
      });
    }
  },


  // async searchRide(req, res) {
  //   try {
  //     // 1. Validate passenger

  //     if (!req.user?.id || !mongoose.Types.ObjectId.isValid(req.user.id)) {
  //       return res.status(401).json({
  //         success: false,
  //         message: "Invalid passenger ID.",
  //       });
  //     }

  //     const passengerId = new mongoose.Types.ObjectId(req.user.id);

  //     // 2. Request body

  //     // const {
  //     //   pickupCoordinates,
  //     //   dropCoordinates,
  //     //   departureTime,
  //     //   vehicleType = "any",
  //     //   seatsRequired = 1,
  //     // } = req.body;

  //     const {
  //       pickupAddress: requestedPickupAddress,
  //       dropAddress: requestedDropAddress,
  //       pickupCoordinates,
  //       dropCoordinates,
  //       departureTime,
  //       vehicleType = "any",
  //       seatsRequired = 1,
  //     } = req.body;

  //     // Format: [longitude, latitude]

  //     const validateCoordinates = (coordinates) => {
  //       if (!Array.isArray(coordinates) || coordinates.length !== 2) {
  //         return false;
  //       }

  //       const [longitude, latitude] = coordinates;

  //       return (
  //         typeof longitude === "number" &&
  //         typeof latitude === "number" &&
  //         Number.isFinite(longitude) &&
  //         Number.isFinite(latitude) &&
  //         longitude >= -180 &&
  //         longitude <= 180 &&
  //         latitude >= -90 &&
  //         latitude <= 90
  //       );
  //     };

  //     if (!validateCoordinates(pickupCoordinates)) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Valid pickup coordinates are required.",
  //       });
  //     }

  //     if (!validateCoordinates(dropCoordinates)) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Valid drop coordinates are required.",
  //       });
  //     }

  //     // 4. Validate departure time

  //     if (!departureTime) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Departure time is required.",
  //       });
  //     }

  //     const departure = new Date(departureTime);

  //     if (Number.isNaN(departure.getTime())) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Invalid departure time.",
  //       });
  //     }

  //     // 5. Validate seats

  //     const seats = Number(seatsRequired);

  //     if (!Number.isInteger(seats) || seats < 1) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Seats required must be a positive integer.",
  //       });
  //     }

  //     // Reverse geocoding

  //     // const getAddress = async (coordinates) => {
  //     //   try {
  //     //     const [longitude, latitude] = coordinates;

  //     //     const response = await axios.get(
  //     //       "https://nominatim.openstreetmap.org/reverse",
  //     //       {
  //     //         params: {
  //     //           lat: latitude,
  //     //           lon: longitude,
  //     //           format: "json",
  //     //         },
  //     //         headers: {
  //     //           "User-Agent": "SanchariRideApp/1.0",
  //     //         },
  //     //         timeout: 10000,
  //     //       }
  //     //     );

  //     //     return (
  //     //       response.data.display_name ||
  //     //       "Location unavailable"
  //     //     );
  //     //   } catch (error) {
  //     //     console.error(
  //     //       "Reverse geocoding error:",
  //     //       error.message
  //     //     );

  //     //     return "Location unavailable";
  //     //   }
  //     // };

  //     // const [pickupAddress, dropAddress] = await Promise.all([
  //     //   getAddress(pickupCoordinates),
  //     //   getAddress(dropCoordinates),
  //     // ]);

  //     // Use frontend addresses first; reverse geocode only as fallback.

  //     const getAddress = async (coordinates) => {
  //       try {
  //         const [longitude, latitude] = coordinates;

  //         const response = await axios.get(
  //           "https://nominatim.openstreetmap.org/reverse",
  //           {
  //             params: {
  //               lat: latitude,
  //               lon: longitude,
  //               format: "json",
  //             },
  //             headers: {
  //               "User-Agent": "SanchariRideApp/1.0",
  //             },
  //             timeout: 10000,
  //           },
  //         );

  //         return response.data?.display_name || "Location unavailable";
  //       } catch (error) {
  //         console.error("Reverse geocoding error:", {
  //           message: error.message,
  //           status: error.response?.status,
  //           response: error.response?.data,
  //         });

  //         return "Location unavailable";
  //       }
  //     };

  //     const [pickupAddress, dropAddress] = await Promise.all([
  //       requestedPickupAddress?.trim()
  //         ? Promise.resolve(requestedPickupAddress.trim())
  //         : getAddress(pickupCoordinates),

  //       requestedDropAddress?.trim()
  //         ? Promise.resolve(requestedDropAddress.trim())
  //         : getAddress(dropCoordinates),
  //     ]);

  //     // Departure time window

  //     const dayStart = new Date(departure);
  //     dayStart.setUTCHours(0, 0, 0, 0);

  //     const dayEnd = new Date(departure);
  //     dayEnd.setUTCHours(23, 59, 59, 999);

  //     const startTime = new Date(
  //       Math.max(departure.getTime() - ONE_HOUR, dayStart.getTime()),
  //     );

  //     const endTime = new Date(
  //       Math.min(departure.getTime() + ONE_HOUR, dayEnd.getTime()),
  //     );

  //     // Fare calculation

  //     const calculateFare = (distanceInKm) => {
  //       const BASE_FARE = 50;
  //       const RATE_PER_KM = 10;

  //       return Math.ceil(BASE_FARE + distanceInKm * RATE_PER_KM);
  //     };

  //     const calculateDistance = (coordinates1, coordinates2) => {
  //       const [lon1, lat1] = coordinates1;
  //       const [lon2, lat2] = coordinates2;

  //       const toRad = (value) => (value * Math.PI) / 180;

  //       const R = 6371;

  //       const dLat = toRad(lat2 - lat1);
  //       const dLon = toRad(lon2 - lon1);

  //       const a =
  //         Math.sin(dLat / 2) ** 2 +
  //         Math.cos(toRad(lat1)) *
  //           Math.cos(toRad(lat2)) *
  //           Math.sin(dLon / 2) ** 2;

  //       return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  //     };

  //     const distanceInKm = calculateDistance(
  //       pickupCoordinates,
  //       dropCoordinates,
  //     );

  //     const estimatedFare = calculateFare(distanceInKm);

  //     const totalFare = estimatedFare * seats;

  //     const discountedFarePerSeat = Math.ceil(estimatedFare * 0.94);

  //     const totalDiscountedFare = discountedFarePerSeat * seats;

  //     // Vehicle filter

  //     const vehicleFilter = vehicleType !== "any" ? { vehicleType } : {};

  //     // Get OSRM road route

  //     const getRoadRoute = async (pickup, drop) => {
  //       const [pickupLng, pickupLat] = pickup;
  //       const [dropLng, dropLat] = drop;

  //       const url =
  //         `https://router.project-osrm.org/route/v1/driving/` +
  //         `${pickupLng},${pickupLat};${dropLng},${dropLat}`;

  //       const response = await axios.get(url, {
  //         params: {
  //           overview: "full",
  //           geometries: "geojson",
  //           steps: false,
  //         },
  //         timeout: 15000,
  //       });

  //       if (response.data.code !== "Ok" || !response.data.routes?.length) {
  //         throw new Error("Unable to generate road route.");
  //       }

  //       return response.data.routes[0].geometry.coordinates;
  //     };

  //     const passengerRouteCoordinates = await getRoadRoute(
  //       pickupCoordinates,
  //       dropCoordinates,
  //     );

  //     // Route overlap calculation

  //     const checkRouteOverlap = (
  //       existingRouteCoordinates,
  //       searchingRouteCoordinates,
  //       searchingPickup,
  //       searchingDrop,
  //     ) => {
  //       try {
  //         if (
  //           !Array.isArray(existingRouteCoordinates) ||
  //           existingRouteCoordinates.length < 2 ||
  //           !Array.isArray(searchingRouteCoordinates) ||
  //           searchingRouteCoordinates.length < 2
  //         ) {
  //           return {
  //             isMatch: false,
  //             reason: "Invalid route coordinates",
  //           };
  //         }

  //         const existingRoute = turf.lineString(existingRouteCoordinates);

  //         const searchingRoute = turf.lineString(searchingRouteCoordinates);

  //         const pickupPoint = turf.point(searchingPickup);
  //         const dropPoint = turf.point(searchingDrop);

  //         const MAX_DISTANCE_KM = 2;
  //         const MIN_OVERLAP_PERCENTAGE = 70;

  //         const nearestPickup = turf.nearestPointOnLine(
  //           existingRoute,
  //           pickupPoint,
  //           { units: "kilometers" },
  //         );

  //         const nearestDrop = turf.nearestPointOnLine(
  //           existingRoute,
  //           dropPoint,
  //           { units: "kilometers" },
  //         );

  //         const pickupDistance = nearestPickup.properties.dist;

  //         const dropDistance = nearestDrop.properties.dist;

  //         if (
  //           pickupDistance > MAX_DISTANCE_KM ||
  //           dropDistance > MAX_DISTANCE_KM
  //         ) {
  //           return {
  //             isMatch: false,
  //             reason: "Pickup or drop is too far from existing route",
  //             pickupDistance,
  //             dropDistance,
  //           };
  //         }

  //         // Check route direction
  //         if (
  //           nearestDrop.properties.location <= nearestPickup.properties.location
  //         ) {
  //           return {
  //             isMatch: false,
  //             reason: "Opposite route direction",
  //             pickupDistance,
  //             dropDistance,
  //           };
  //         }

  //         // Calculate overlap percentage
  //         const routeLength = turf.length(searchingRoute, {
  //           units: "kilometers",
  //         });

  //         let totalPoints = 0;
  //         let overlappingPoints = 0;

  //         const sampleInterval = 1;
  //         const totalSamples = Math.ceil(routeLength);

  //         for (let i = 0; i <= totalSamples; i++) {
  //           const distance = Math.min(i * sampleInterval, routeLength);

  //           const samplePoint = turf.along(searchingRoute, distance, {
  //             units: "kilometers",
  //           });

  //           const nearestPoint = turf.nearestPointOnLine(
  //             existingRoute,
  //             samplePoint,
  //             { units: "kilometers" },
  //           );

  //           totalPoints++;

  //           if (nearestPoint.properties.dist <= MAX_DISTANCE_KM) {
  //             overlappingPoints++;
  //           }
  //         }

  //         const overlapPercentage =
  //           totalPoints > 0 ? (overlappingPoints / totalPoints) * 100 : 0;

  //         return {
  //           isMatch: overlapPercentage >= MIN_OVERLAP_PERCENTAGE,
  //           overlapPercentage,
  //           pickupDistance,
  //           dropDistance,
  //         };
  //       } catch (error) {
  //         return {
  //           isMatch: false,
  //           reason: error.message,
  //         };
  //       }
  //     };

  //     // Find matching scheduled rides
  //     // Search center = manually selected pickup

  //     const matchingRidesRaw = await Ride.aggregate([
  //       {
  //         $geoNear: {
  //           near: {
  //             type: "Point",
  //             coordinates: pickupCoordinates,
  //           },
  //           key: "pickupLocation",
  //           distanceField: "pickupDistance",
  //           maxDistance: SEARCH_RADIUS_METERS,
  //           spherical: true,
  //           query: {
  //             driverId: { $ne: passengerId },
  //             status: "scheduled",
  //             availableSeats: { $gte: seats },
  //             departureTime: {
  //               $gte: startTime,
  //               $lte: endTime,
  //             },
  //             ...vehicleFilter,
  //           },
  //         },
  //       },

  //       // Driver details
  //       {
  //         $lookup: {
  //           from: "users",
  //           localField: "driverId",
  //           foreignField: "_id",
  //           as: "driver",
  //         },
  //       },

  //       { $unwind: "$driver" },

  //       // Driver application
  //       {
  //         $lookup: {
  //           from: "driverapplications",
  //           localField: "driverId",
  //           foreignField: "userId",
  //           as: "driverApplication",
  //         },
  //       },

  //       { $unwind: "$driverApplication" },

  //       // Get driver's current GPS location
  //       {
  //         $lookup: {
  //           from: DriverAvailability.collection.name,
  //           localField: "driverId",
  //           foreignField: "driverId",
  //           as: "driverAvailability",
  //         },
  //       },

  //       {
  //         $unwind: {
  //           path: "$driverAvailability",
  //           preserveNullAndEmptyArrays: true,
  //         },
  //       },

  //       // Confirmed booking summary
  //       {
  //         $lookup: {
  //           from: Booking.collection.name,
  //           let: { rideId: "$_id" },
  //           pipeline: [
  //             {
  //               $match: {
  //                 $expr: {
  //                   $and: [
  //                     { $eq: ["$rideId", "$$rideId"] },
  //                     { $eq: ["$bookingStatus", "confirmed"] },
  //                   ],
  //                 },
  //               },
  //             },
  //             {
  //               $group: {
  //                 _id: null,
  //                 bookingCount: { $sum: 1 },
  //                 seatsBooked: { $sum: "$seatsBooked" },
  //               },
  //             },
  //           ],
  //           as: "bookingSummary",
  //         },
  //       },

  //       {
  //         $addFields: {
  //           confirmedBookings: {
  //             $ifNull: [
  //               {
  //                 $arrayElemAt: ["$bookingSummary.bookingCount", 0],
  //               },
  //               0,
  //             ],
  //           },

  //           bookedSeats: {
  //             $ifNull: [
  //               {
  //                 $arrayElemAt: ["$bookingSummary.seatsBooked", 0],
  //               },
  //               0,
  //             ],
  //           },
  //         },
  //       },

  //       // Booked passengers
  //       {
  //         $lookup: {
  //           from: Booking.collection.name,
  //           let: { rideId: "$_id" },
  //           pipeline: [
  //             {
  //               $match: {
  //                 $expr: {
  //                   $and: [
  //                     { $eq: ["$rideId", "$$rideId"] },
  //                     { $eq: ["$bookingStatus", "confirmed"] },
  //                   ],
  //                 },
  //               },
  //             },

  //             {
  //               $lookup: {
  //                 from: "users",
  //                 localField: "passengerId",
  //                 foreignField: "_id",
  //                 as: "passenger",
  //               },
  //             },

  //             {
  //               $unwind: {
  //                 path: "$passenger",
  //                 preserveNullAndEmptyArrays: true,
  //               },
  //             },

  //             {
  //               $project: {
  //                 _id: 1,
  //                 passengerId: 1,
  //                 seatsBooked: 1,
  //                 fare: 1,
  //                 bookingStatus: 1,
  //                 confirmedAt: 1,

  //                 passenger: {
  //                   _id: "$passenger._id",
  //                   name: "$passenger.name",
  //                   email: "$passenger.email",
  //                   phone: "$passenger.phone",
  //                   image: "$passenger.image",
  //                   role: "$passenger.role",
  //                   isVerified: "$passenger.isVerified",
  //                 },
  //               },
  //             },
  //           ],
  //           as: "bookedUsers",
  //         },
  //       },

  //       // Final projection
  //       {
  //         $project: {
  //           driverCurrentLocation: "$driverAvailability.currentLocation",

  //           driverId: 1,
  //           journeyRequestId: 1,
  //           pickupLocation: 1,
  //           dropLocation: 1,
  //           routePath: 1,
  //           departureTime: 1,
  //           estimatedDurationMinutes: 1,
  //           vehicleType: 1,
  //           vehicleNumber: 1,
  //           vehicleModel: 1,
  //           totalPassengerSeats: 1,
  //           availableSeats: 1,
  //           pricePerSeat: 1,
  //           status: 1,
  //           pickupDistance: 1,
  //           confirmedBookings: 1,
  //           bookedSeats: 1,

  //           driver: {
  //             _id: "$driver._id",
  //             name: "$driver.name",
  //             email: "$driver.email",
  //             phone: "$driver.phone",
  //             image: "$driver.image",
  //             role: "$driver.role",
  //             isVerified: "$driver.isVerified",
  //           },

  //           bookedUsers: 1,

  //           driverApplication: {
  //             vehicleType: "$driverApplication.vehicleType",
  //             vehicleModel: "$driverApplication.vehicleModel",
  //             vehicleNumber: "$driverApplication.vehicleNumber",
  //           },
  //         },
  //       },
  //     ]);

  //     //  Check matching ride routes

  //     const matchingRideResults = await Promise.all(
  //       matchingRidesRaw.map(async (ride) => {
  //         try {
  //           let existingRouteCoordinates = ride.routePath?.coordinates;

  //           if (
  //             !Array.isArray(existingRouteCoordinates) ||
  //             existingRouteCoordinates.length < 2
  //           ) {
  //             existingRouteCoordinates = await getRoadRoute(
  //               ride.pickupLocation.coordinates,
  //               ride.dropLocation.coordinates,
  //             );
  //           }

  //           const overlap = checkRouteOverlap(
  //             existingRouteCoordinates,
  //             passengerRouteCoordinates,
  //             pickupCoordinates,
  //             dropCoordinates,
  //           );

  //           if (!overlap.isMatch) {
  //             return null;
  //           }

  //           return {
  //             ...ride,
  //             ...overlap,
  //           };
  //         } catch (error) {
  //           console.error(
  //             "Scheduled ride route error:",
  //             ride._id,
  //             error.message,
  //           );

  //           return null;
  //         }
  //       }),
  //     );

  //     const matchingRides = matchingRideResults.filter(Boolean);

  //     // Nearby available drivers

  //     const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

  //     // const nearbyDrivers = await DriverAvailability.aggregate([
  //     //   {
  //     //     $geoNear: {
  //     //       near: {
  //     //         type: "Point",
  //     //         coordinates: pickupCoordinates,
  //     //       },
  //     //       key: "currentLocation",
  //     //       distanceField: "distance",
  //     //       // maxDistance: SEARCH_RADIUS_METERS,
  //     //       spherical: true,

  //     //       query: {
  //     //         driverId: { $ne: passengerId },
  //     //         isAvailable: true,
  //     //         totalSeats: { $gte: seats },
  //     //         lastActiveAt: { $gte: thirtyMinutesAgo },
  //     //       },
  //     //     },
  //     //   },

  //     //   // Exclude drivers with an active ride
  //     //   {
  //     //     $lookup: {
  //     //       from: "rides",
  //     //       let: { driverId: "$driverId" },
  //     //       pipeline: [
  //     //         {
  //     //           $match: {
  //     //             $expr: {
  //     //               $and: [
  //     //                 { $eq: ["$driverId", "$$driverId"] },
  //     //                 {
  //     //                   $in: [
  //     //                     "$status",
  //     //                     ["scheduled", "ongoing"],
  //     //                   ],
  //     //                 },
  //     //               ],
  //     //             },
  //     //           },
  //     //         },
  //     //         { $limit: 1 },
  //     //       ],
  //     //       as: "activeRide",
  //     //     },
  //     //   },

  //     //   {
  //     //     $match: {
  //     //       activeRide: { $size: 0 },
  //     //     },
  //     //   },

  //     //   // Driver details
  //     //   {
  //     //     $lookup: {
  //     //       from: "users",
  //     //       localField: "driverId",
  //     //       foreignField: "_id",
  //     //       as: "driver",
  //     //     },
  //     //   },

  //     //   { $unwind: "$driver" },

  //     //   // Driver application
  //     //   {
  //     //     $lookup: {
  //     //       from: "driverapplications",
  //     //       localField: "driverId",
  //     //       foreignField: "userId",
  //     //       as: "driverApplication",
  //     //     },
  //     //   },

  //     //   { $unwind: "$driverApplication" },

  //     //   // Final projection
  //     //   {
  //     //     $project: {
  //     //       _id: 1,
  //     //       driverId: 1,

  //     //       // Actual driver GPS location from MongoDB
  //     //       currentLocation: 1,

  //     //       totalSeats: 1,
  //     //       distance: 1,
  //     //       lastActiveAt: 1,

  //     //       driver: {
  //     //         _id: "$driver._id",
  //     //         name: "$driver.name",
  //     //         image: "$driver.image",
  //     //         phone: "$driver.phone",
  //     //         isVerified: "$driver.isVerified",
  //     //       },

  //     //       driverApplication: {
  //     //         vehicleType: "$driverApplication.vehicleType",
  //     //         vehicleModel: "$driverApplication.vehicleModel",
  //     //         vehicleNumber: "$driverApplication.vehicleNumber",
  //     //       },
  //     //     },
  //     //   },
  //     // ]);

  //     const nearbyDrivers = await DriverAvailability.aggregate([
  //       {
  //         $geoNear: {
  //           near: {
  //             type: "Point",
  //             coordinates: pickupCoordinates,
  //           },
  //           key: "currentLocation",
  //           distanceField: "distance",
  //           // maxDistance: SEARCH_RADIUS_METERS,
  //           spherical: true,

  //           query: {
  //             driverId: { $ne: passengerId },
  //             isAvailable: true,
  //             totalSeats: { $gte: seats },
  //             lastActiveAt: { $gte: thirtyMinutesAgo },
  //           },
  //         },
  //       },

  //       // Exclude drivers with an active ride
  //       {
  //         $lookup: {
  //           from: "rides",
  //           let: { driverId: "$driverId" },
  //           pipeline: [
  //             {
  //               $match: {
  //                 $expr: {
  //                   $and: [
  //                     { $eq: ["$driverId", "$$driverId"] },
  //                     {
  //                       $in: ["$status", ["scheduled", "ongoing"]],
  //                     },
  //                   ],
  //                 },
  //               },
  //             },
  //             { $limit: 1 },
  //           ],
  //           as: "activeRide",
  //         },
  //       },

  //       {
  //         $match: {
  //           activeRide: { $size: 0 },
  //         },
  //       },

  //       // Driver details
  //       {
  //         $lookup: {
  //           from: "users",
  //           localField: "driverId",
  //           foreignField: "_id",
  //           as: "driver",
  //         },
  //       },

  //       { $unwind: "$driver" },

  //       // Driver application
  //       {
  //         $lookup: {
  //           from: "driverapplications",
  //           localField: "driverId",
  //           foreignField: "userId",
  //           as: "driverApplication",
  //         },
  //       },

  //       { $unwind: "$driverApplication" },

  //       // Final projection
  //       {
  //         $project: {
  //           _id: 1,
  //           driverId: 1,

  //           // Actual driver GPS location from MongoDB
  //           currentLocation: 1,

  //           totalSeats: 1,
  //           distance: 1,
  //           lastActiveAt: 1,

  //           driver: {
  //             _id: "$driver._id",
  //             name: "$driver.name",
  //             image: "$driver.image",
  //             phone: "$driver.phone",
  //             isVerified: "$driver.isVerified",
  //           },

  //           driverApplication: {
  //             vehicleType: "$driverApplication.vehicleType",
  //             vehicleModel: "$driverApplication.vehicleModel",
  //             vehicleNumber: "$driverApplication.vehicleNumber",
  //           },
  //         },
  //       },
  //     ]);

  //     // ---------------------------------------------
  //     // 16. Debug results
  //     // ---------------------------------------------

  //     console.log("========== SEARCH RESULTS ==========");

  //     console.log({
  //       pickupCoordinates,
  //       dropCoordinates,
  //       nearbyDriversCount: nearbyDrivers.length,
  //       matchingRidesCount: matchingRides.length,
  //       nearbyDrivers,
  //     });

  //     nearbyDrivers.forEach((driver, index) => {
  //       console.log(`Nearby driver ${index + 1}:`, {
  //         name: driver.driver?.name,
  //         coordinates: driver.currentLocation?.coordinates,
  //         distanceKm: (driver.distance / 1000).toFixed(2),
  //       });
  //     });

  //     matchingRides.forEach((ride, index) => {
  //       console.log(`Matching ride ${index + 1}:`, {
  //         driver: ride.driver?.name,
  //         driverCurrentLocation:
  //           ride.driverCurrentLocation?.coordinates || null,
  //       });
  //     });

  //     // ---------------------------------------------
  //     // 17. Final response
  //     // ---------------------------------------------

  //     return res.status(httpStatusCode.OK).json({
  //       success: true,
  //       message: "Journey search completed successfully.",

  //       data: {
  //         matchingRides,
  //         nearbyDrivers,
  //       },

  //       counts: {
  //         matchingRides: matchingRides.length,
  //         nearbyDrivers: nearbyDrivers.length,
  //         total: matchingRides.length + nearbyDrivers.length,
  //       },

  //       searchCriteria: {
  //         pickupCoordinates,
  //         dropCoordinates,
  //         pickupAddress,
  //         dropAddress,
  //         departureTime: departure,
  //         startTime,
  //         endTime,
  //         vehicleType,
  //         seatsRequired: seats,
  //         estimatedFare,
  //         totalFare,
  //         totalDiscountedFare,
  //       },
  //     });
  //   } catch (error) {
  //     console.error("Search journeys error:", error);

  //     return res.status(httpStatusCode.SERVER_ERROR).json({
  //       success: false,
  //       message: "Failed to search journeys.",
  //       error:
  //         process.env.NODE_ENV === "development" ? error.message : undefined,
  //     });
  //   }
  // },


  // Forward geocoding: address -> coordinates
  
  // async searchLocation(req, res) {
  //   try {
  //     const { q } = req.query;

  //     if (typeof q !== "string" || !q.trim()) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Location query is required.",
  //       });
  //     }

  //     const response = await axios.get(
  //       "https://nominatim.openstreetmap.org/search",
  //       {
  //         params: {
  //           q: q.trim(),
  //           format: "jsonv2",
  //           limit: 5,
  //           addressdetails: 1,
  //         },
  //         headers: {
  //           "User-Agent": "SanchariRideApp/1.0",
  //         },
  //         timeout: 10000,
  //       },
  //     );

  //     const locations = response.data.map((item) => ({
  //       display_name: item.display_name,
  //       lat: Number(item.lat),
  //       lon: Number(item.lon),
  //       coordinates: [Number(item.lon), Number(item.lat)],
  //       place_id: item.place_id,
  //       type: item.type,
  //       address: item.address,
  //     }));

  //     return res.status(httpStatusCode.OK).json({
  //       success: true,
  //       message: "Location search completed successfully.",
  //       data: locations,
  //     });
  //   } catch (error) {
  //     console.error("Forward geocoding error:", {
  //       message: error.message,
  //       status: error.response?.status,
  //       response: error.response?.data,
  //     });

  //     return res.status(httpStatusCode.SERVER_ERROR).json({
  //       success: false,
  //       message: "Failed to search location.",
  //       error:
  //         process.env.NODE_ENV === "development" ? error.message : undefined,
  //     });
  //   }
  // },



// async searchLocation(req, res) {
//   try {
//     const { q } = req.query;

//     if (typeof q !== "string" || !q.trim()) {
//       return res.status(400).json({
//         success: false,
//         message: "Location query is required.",
//       });
//     }

//     const response = await axios.get(
//   "https://nominatim.openstreetmap.org/search",
//   {
//     params: {
//       q: q.trim(),
//       format: "jsonv2",
//       limit: 5,
//       addressdetails: 1,
//     },
//     headers: {
//       "User-Agent": "SanchariRideApp/1.0 (contact: your-email@gmail.com)",
//       "Accept": "application/json",
//       "Accept-Language": "en",
//     },
//     timeout: 15000,
//   }
// );

//     const locations = response.data.map((item) => ({
//       display_name: item.display_name,
//       lat: Number(item.lat),
//       lon: Number(item.lon),
//       coordinates: [Number(item.lon), Number(item.lat)],
//       place_id: item.place_id,
//       type: item.type,
//       address: item.address,
//     }));

//     return res.status(httpStatusCode.OK).json({
//       success: true,
//       message: "Location search completed successfully.",
//       data: locations,
//     });

//   } catch (error) {
//     console.error("Forward geocoding error:", {
//       message: error.message,
//       status: error.response?.status,
//       response: error.response?.data,
//       headers: error.response?.headers,
//       code: error.code,
//       url: error.config?.url,
//     });

//     return res.status(httpStatusCode.SERVER_ERROR).json({
//       success: false,
//       message: "Failed to search location.",
//     });
//   }
// },



async searchLocation(req, res) {
  try {
    const { q } = req.query;

    if (typeof q !== "string" || !q.trim()) {
      return res.status(400).json({
        success: false,
        message: "Location query is required.",
      });
    }

    const response = await axios.get(
      "https://api.geoapify.com/v1/geocode/search",
      {
        params: {
          text: q.trim(),
          format: "json",
          limit: 5,
          apiKey: process.env.GEOAPIFY_API_KEY,
        },
        timeout: 15000,
      }
    );

    const locations = response.data.results.map((item) => ({
      display_name: item.formatted,
      lat: Number(item.lat),
      lon: Number(item.lon),
      coordinates: [Number(item.lon), Number(item.lat)],
      place_id: item.place_id,
      type: item.result_type,
      address: item.address_line1,
    }));

    return res.status(httpStatusCode.OK).json({
      success: true,
      message: "Location search completed successfully.",
      data: locations,
    });

  } catch (error) {
    console.error("Geoapify geocoding error:", {
      message: error.message,
      status: error.response?.status,
      response: error.response?.data,
    });

    return res.status(httpStatusCode.SERVER_ERROR).json({
      success: false,
      message: "Failed to search location.",
    });
  }
},


  async createRideRequest(req, res) {
    try {
      const passengerId = req.user.id;

      const {
        driverId,
        rideId,
        pickupLocation,
        dropLocation,
        seatsRequested,
        departureTime,
      } = req.body;

      // 1. Validate required fields
      if (
        !mongoose.isValidObjectId(driverId) ||
        (rideId && !mongoose.isValidObjectId(rideId)) ||
        !pickupLocation?.address ||
        !dropLocation?.address ||
        !Array.isArray(pickupLocation?.coordinates) ||
        !Array.isArray(dropLocation?.coordinates) ||
        pickupLocation.coordinates.length !== 2 ||
        dropLocation.coordinates.length !== 2 ||
        !pickupLocation.coordinates.every(
          (coordinate) =>
            typeof coordinate === "number" && Number.isFinite(coordinate),
        ) ||
        !dropLocation.coordinates.every(
          (coordinate) =>
            typeof coordinate === "number" && Number.isFinite(coordinate),
        ) ||
        !Number.isInteger(seatsRequested) ||
        seatsRequested < 1 ||
        !departureTime ||
        Number.isNaN(new Date(departureTime).getTime())
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide valid ride details.",
        });
      }

      const requestedDepartureTime = new Date(departureTime);

      // 2. Check passenger and driver
      if (passengerId.toString() === driverId.toString()) {
        return res.status(400).json({
          success: false,
          message: "You cannot book your own ride.",
        });
      }

      const driver = await User.findOne({
        _id: driverId,
        role: "driver",
        isVerified: true,
      });

      if (!driver) {
        return res.status(404).json({
          success: false,
          message: "Verified driver not found.",
        });
      }

      // 3. Check driver availability
      const availability = await DriverAvailability.findOne({
        driverId,
        isAvailable: true,
      });

      console.log("availability", availability);

      if (!availability) {
        return res.status(400).json({
          success: false,
          message: "Driver is currently unavailable.",
        });
      }

      if (availability.totalSeats < seatsRequested) {
        return res.status(400).json({
          success: false,
          message: "Not enough passenger seats available.",
        });
      }

      // 4. Validate existing ride, if joining one
      let existingPassengers = [];

      if (rideId) {
        const existingRide = await Ride.findOne({
          _id: rideId,
          driverId,
          status: "scheduled",
        });

        if (!existingRide) {
          return res.status(404).json({
            success: false,
            message: "Existing ride not found or unavailable.",
          });
        }

        // Check that the requested departure matches the existing ride
        if (
          new Date(existingRide.departureTime).getTime() !==
          requestedDepartureTime.getTime()
        ) {
          return res.status(400).json({
            success: false,
            message: "Departure time does not match the existing ride.",
          });
        }

        // Find confirmed passengers
        const bookings = await Booking.find({
          rideId,
          bookingStatus: "confirmed",
        }).select("passengerId");

        existingPassengers = [
          ...new Set(
            bookings
              .map((booking) => booking.passengerId.toString())
              .filter((id) => id !== passengerId.toString()),
          ),
        ];

        // Prevent duplicate passenger booking
        const alreadyBooked = bookings.some(
          (booking) =>
            booking.passengerId.toString() === passengerId.toString(),
        );

        if (alreadyBooked) {
          return res.status(409).json({
            success: false,
            message: "You are already a passenger on this ride.",
          });
        }

        // Check existing ride seat availability
        if (existingRide.availableSeats < seatsRequested) {
          return res.status(400).json({
            success: false,
            message: "Not enough seats available on this ride.",
          });
        }
      }

      // 5. Prevent duplicate pending requests
      const duplicateRequest = await RideRequest.findOne({
        passengerId,
        driverId,
        rideId: rideId || null,
        status: "pending",
        expiresAt: { $gt: new Date() },
      });

      if (duplicateRequest) {
        return res.status(409).json({
          success: false,
          message: "You already have a pending request for this ride.",
        });
      }

      // 6. Calculate fare on backend
      const distanceInKm = calculateDistance(
        pickupLocation.coordinates,
        dropLocation.coordinates,
      );

      const BASE_FARE = 50;
      const RATE_PER_KM = 10;
      const JOINING_DISCOUNT = 0.94;

      let farePerSeat = Math.ceil(BASE_FARE + distanceInKm * RATE_PER_KM);

      // 6% discount for joining an existing ride
      if (rideId) {
        farePerSeat = Math.ceil(farePerSeat * JOINING_DISCOUNT);
      }

      const totalFare = farePerSeat * seatsRequested;

      // 7. Create ride request
      const rideRequest = await RideRequest.create({
        passengerId,
        driverId,
        rideId: rideId || null,
        pickupLocation,
        dropLocation,
        seatsRequested,
        fare: totalFare,
        status: "pending",
        departureTime: requestedDepartureTime,
        expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      });

      // 8. Prepare Socket.IO notification
      const io = req.app.get("io");

      const notification = {
        id: rideRequest._id.toString(),
        title: rideId ? "New Passenger Request" : "New Ride Request",
        message: rideId
          ? "A passenger wants to join your existing ride."
          : "A passenger has requested a new ride.",
        rideRequestId: rideRequest._id.toString(),
        passengerId: passengerId.toString(),
        driverId: driverId.toString(),
        rideId: rideId ? rideId.toString() : null,
        fare: totalFare,
        seatsRequested,
        createdAt: new Date().toISOString(),
      };

      // 9. Send notifications
      if (io) {
        // Notify driver
        io.to(`user:${driverId.toString()}`).emit(
          "rideRequestReceived",
          notification,
        );

        console.log("Driver notification emitted");

        // Notify existing passengers only for an existing ride
        if (rideId && existingPassengers.length > 0) {
          existingPassengers.forEach((existingPassengerId) => {
            io.to(`user:${existingPassengerId}`).emit(
              "newPassengerJoinedRequest",
              notification,
            );
          });

          console.log("Existing passengers notified");
        }
      }

      // 10. Send response
      return res.status(201).json({
        success: true,
        message: "Ride request sent successfully.",
        data: rideRequest,
      });
    } catch (error) {
      console.error("Create ride request error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to create ride request.",
        error:
          process.env.NODE_ENV === "development" ? error.message : undefined,
      });
    }
  },

  async getMyBookings(req, res) {
    try {
      const passengerId = new mongoose.Types.ObjectId(req.user.id);

      const bookings = await Booking.aggregate([
        {
          $match: { passengerId },
        },

        // Get ride details
        {
          $lookup: {
            from: "rides",
            localField: "rideId",
            foreignField: "_id",
            as: "rideId",
          },
        },
        {
          $unwind: {
            path: "$rideId",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Get ride request details
        {
          $lookup: {
            from: "riderequests",
            localField: "rideRequestId",
            foreignField: "_id",
            as: "rideRequestId",
          },
        },
        {
          $unwind: {
            path: "$rideRequestId",
            preserveNullAndEmptyArrays: true,
          },
        },

        // Get driver details separately
        {
          $lookup: {
            from: "users",
            let: { driverId: "$rideRequestId.driverId" },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $eq: ["$_id", "$$driverId"],
                  },
                },
              },
              {
                $project: {
                  name: 1,
                  email: 1,
                  phone: 1,
                  image: 1,
                  isVerified: 1,
                  vehicleDetails: 1,
                },
              },
            ],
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
          $sort: { createdAt: -1 },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "Your bookings fetched successfully.",
        totalBookings: bookings.length,
        data: bookings,
      });
    } catch (error) {
      console.error("Get my bookings error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch your bookings.",
      });
    }
  },

  async getCurrentRide(req, res) {
    try {
      if (!mongoose.Types.ObjectId.isValid(req.user.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid passenger ID.",
        });
      }

      const passengerId = new mongoose.Types.ObjectId(req.user.id);

      const currentRide = await Booking.aggregate([
        {
          $match: {
            passengerId,
            bookingStatus: { $in: ["confirmed", "completed"] },
          },
        },

        {
          $lookup: {
            from: "rides",
            localField: "rideId",
            foreignField: "_id",
            as: "rideId",
          },
        },
        {
          $unwind: {
            path: "$rideId",
            preserveNullAndEmptyArrays: true,
          },
        },

        {
          $lookup: {
            from: "riderequests",
            localField: "rideRequestId",
            foreignField: "_id",
            as: "rideRequestId",
          },
        },
        {
          $unwind: {
            path: "$rideRequestId",
            preserveNullAndEmptyArrays: true,
          },
        },

        {
          $lookup: {
            from: "users",
            let: {
              driverId: "$rideRequestId.driverId",
            },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $eq: ["$_id", "$$driverId"],
                  },
                },
              },
              {
                $project: {
                  name: 1,
                  email: 1,
                  phone: 1,
                  image: 1,
                  isVerified: 1,
                  vehicleDetails: 1,
                },
              },
            ],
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
          $lookup: {
            from: "payments",
            localField: "_id",
            foreignField: "bookingId",
            as: "payment",
          },
        },
        {
          $unwind: {
            path: "$payment",
            preserveNullAndEmptyArrays: true,
          },
        },

        {
          $sort: {
            createdAt: -1,
          },
        },

        {
          $limit: 1,
        },
      ]);

      return res.status(200).json({
        success: true,
        message: currentRide.length
          ? "Current ride fetched successfully."
          : "No current ride found.",
        data: currentRide[0] || null,
      });
    } catch (error) {
      console.error("Get current ride error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch current ride.",
      });
    }
  },

  async cancelBooking(req, res) {
    try {
      const passengerId = req.user.id;
      const { bookingId } = req.body;

      // 1. Validate booking ID
      if (!bookingId) {
        return res.status(400).json({
          success: false,
          message: "Booking ID is required.",
        });
      }

      // 2. Find passenger's confirmed booking
      const booking = await Booking.findOne({
        _id: bookingId,
        passengerId,
        bookingStatus: "confirmed",
      });

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Confirmed booking not found.",
        });
      }

      // 3. Check 3-minute cancellation window
      const currentTime = Date.now();

      const confirmedTime = new Date(booking.confirmedAt).getTime();

      const cancellationDeadline = confirmedTime + 3 * 60 * 1000;

      if (currentTime < confirmedTime || currentTime > cancellationDeadline) {
        return res.status(400).json({
          success: false,
          message: "The 3-minute cancellation period has expired.",
        });
      }

      // 4. Atomically cancel booking
      const cancelledBooking = await Booking.findOneAndUpdate(
        {
          _id: bookingId,
          passengerId,
          bookingStatus: "confirmed",
          confirmedAt: {
            $gte: new Date(currentTime - 3 * 60 * 1000),
            $lte: new Date(currentTime),
          },
        },
        {
          $set: {
            bookingStatus: "cancelled",
            cancelledAt: new Date(),
          },
        },
        { new: true },
      );

      if (!cancelledBooking) {
        return res.status(409).json({
          success: false,
          message:
            "Booking could not be cancelled. Please check its status and cancellation time.",
        });
      }

      // 5. Find ride and driver
      const ride = await Ride.findById(cancelledBooking.rideId);

      // 6. Find remaining confirmed passengers
      const remainingBookings = await Booking.find({
        rideId: cancelledBooking.rideId,
        bookingStatus: "confirmed",
      }).select("passengerId");

      // 7. Socket.IO notifications
      const io = req.app.get("io");

      if (io && ride) {
        const notification = {
          id: cancelledBooking._id.toString(),
          title: "Booking Cancelled",
          message: "A passenger has cancelled their booking.",
          bookingId: cancelledBooking._id,
          rideId: cancelledBooking.rideId,
          passengerId,
          driverId: ride.driverId,
          createdAt: new Date(),
        };

        // Notify driver
        io.to(`user:${ride.driverId}`).emit(
          "rideRequestCancelled",
          notification,
        );

        // Notify remaining passengers
        remainingBookings.forEach((item) => {
          io.to(`user:${item.passengerId}`).emit(
            "rideRequestCancelled",
            notification,
          );
        });
      }

      return res.status(200).json({
        success: true,
        message: "Booking cancelled successfully.",
        data: cancelledBooking,
      });
    } catch (error) {
      console.error("Cancel booking error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to cancel booking.",
      });
    }
  },
};

module.exports = rideController;
