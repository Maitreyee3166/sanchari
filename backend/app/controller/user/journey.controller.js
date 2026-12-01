// const mongoose = require("mongoose");

// const JourneyRequest = require("../../models/JourneyRequest");
// const DriverAvailability = require("../../models/DriverAvailability");
// const Ride = require("../../models/Ride");
// const Booking = require("../../models/Booking");
// const { default: axios } = require("axios");
// const httpStatusCode = require("../../utils/httpStatusCode");

// const EARTH_RADIUS_KM = 6371;
// // const SEARCH_RADIUS_METERS = 10000;
// const SEARCH_RADIUS_METERS = 100000;
// const ONE_HOUR = 60 * 60 * 1000;

// const isValidCoordinates = (coordinates) => {
//   return (
//     Array.isArray(coordinates) &&
//     coordinates.length === 2 &&
//     coordinates.every(
//       (value) => typeof value === "number" && Number.isFinite(value),
//     ) &&
//     coordinates[0] >= -180 &&
//     coordinates[0] <= 180 &&
//     coordinates[1] >= -90 &&
//     coordinates[1] <= 90
//   );
// };

// const calculateDistanceKm = (coordinates1, coordinates2) => {
//   const toRadians = (degree) => (degree * Math.PI) / 180;

//   const [longitude1, latitude1] = coordinates1;
//   const [longitude2, latitude2] = coordinates2;

//   const latitudeDifference = toRadians(latitude2 - latitude1);
//   const longitudeDifference = toRadians(longitude2 - longitude1);

//   const a =
//     Math.sin(latitudeDifference / 2) ** 2 +
//     Math.cos(toRadians(latitude1)) *
//       Math.cos(toRadians(latitude2)) *
//       Math.sin(longitudeDifference / 2) ** 2;

//   return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
// };

// const journeyController = {

//   async searchJourneys(req, res) {
//     try {
//       // 1. Validate passenger
//       if (!mongoose.Types.ObjectId.isValid(req.user.id)) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid passenger ID.",
//         });
//       }

//       const passengerId = new mongoose.Types.ObjectId(req.user.id);

//       // 2. Request data
//       const {
//         pickupCoordinates,
//         dropCoordinates,
//         departureTime,
//         vehicleType = "any",
//         seatsRequired = 1,
//       } = req.body;

//       // 3. Validate coordinates
//       if (!isValidCoordinates(pickupCoordinates)) {
//         return res.status(400).json({
//           success: false,
//           message: "Valid pickup coordinates are required.",
//         });
//       }

//       if (!isValidCoordinates(dropCoordinates)) {
//         return res.status(400).json({
//           success: false,
//           message: "Valid drop coordinates are required.",
//         });
//       }

//       // 4. Validate departure time
//       if (!departureTime) {
//         return res.status(400).json({
//           success: false,
//           message: "Departure time is required.",
//         });
//       }

//       const departure = new Date(departureTime);

//       if (Number.isNaN(departure.getTime())) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid departure time.",
//         });
//       }

//       // 5. Validate seats
//       const seats = Number(seatsRequired);

//       if (!Number.isInteger(seats) || seats < 1) {
//         return res.status(400).json({
//           success: false,
//           message: "Seats required must be a positive integer.",
//         });
//       }

//       // =========================================
//       // CONVERT COORDINATES INTO ADDRESSES
//       // =========================================

//       const getAddress = async (coordinates) => {
//         try {
//           const [longitude, latitude] = coordinates;

//           const response = await axios.get(
//             "https://nominatim.openstreetmap.org/reverse",
//             {
//               params: {
//                 lat: latitude,
//                 lon: longitude,
//                 format: "json",
//               },
//               headers: {
//                 "User-Agent":
//                   "SanchariRideApp/1.0 (contact: maitreyeesamanta56@gmail.com",
//               },
//               timeout: 10000,
//             },
//           );

//           return response.data.display_name || "Location unavailable";
//         } catch (error) {
//           console.error(
//             "Reverse geocoding error:",
//             error.response?.data || error.message,
//           );

//           return "Location unavailable";
//         }
//       };

//       const [pickupAddress, dropAddress] = await Promise.all([
//         getAddress(pickupCoordinates),
//         getAddress(dropCoordinates),
//       ]);

//       // 6. Departure window: same UTC day, within +/- 1 hour
//       const dayStart = new Date(departure);
//       dayStart.setUTCHours(0, 0, 0, 0);

//       const dayEnd = new Date(departure);
//       dayEnd.setUTCHours(23, 59, 59, 999);

//       const startTime = new Date(
//         Math.max(departure.getTime() - ONE_HOUR, dayStart.getTime()),
//       );

//       const endTime = new Date(
//         Math.min(departure.getTime() + ONE_HOUR, dayEnd.getTime()),
//       );

//       const calculateFare = (distanceInKm) => {
//         const BASE_FARE = 50;
//         const RATE_PER_KM = 10;

//         return Math.ceil(BASE_FARE + distanceInKm * RATE_PER_KM);
//       };

//       const calculateDistance = (coordinates1, coordinates2) => {
//         const [lon1, lat1] = coordinates1;
//         const [lon2, lat2] = coordinates2;

//         const toRad = (value) => (value * Math.PI) / 180;

//         const R = 6371;

//         const dLat = toRad(lat2 - lat1);
//         const dLon = toRad(lon2 - lon1);

//         const a =
//           Math.sin(dLat / 2) ** 2 +
//           Math.cos(toRad(lat1)) *
//             Math.cos(toRad(lat2)) *
//             Math.sin(dLon / 2) ** 2;

//         return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//       };

//       const distanceInKm = calculateDistance(
//         pickupCoordinates,
//         dropCoordinates,
//       );

//       const estimatedFare = calculateFare(distanceInKm);

//       const totalFare = estimatedFare * seats;

//       const discountedFarePerSeat = Math.ceil(estimatedFare * 0.94);

//       const totalDiscountedFare = discountedFarePerSeat * seats;

//       // 7. Vehicle filter
//       const vehicleFilter = vehicleType !== "any" ? { vehicleType } : {};

//       // =========================================
//       // A. MATCHING SCHEDULED RIDES
//       // =========================================

//       const matchingRidesRaw = await Ride.aggregate([
//         // 1. Find existing scheduled rides
//         {
//           $geoNear: {
//             near: {
//               type: "Point",
//               coordinates: pickupCoordinates,
//             },
//             key: "pickupLocation",
//             distanceField: "pickupDistance",
//             maxDistance: SEARCH_RADIUS_METERS,
//             spherical: true,
//             query: {
//               driverId: { $ne: passengerId },
//               status: "scheduled",
//               availableSeats: { $gte: seats },
//               departureTime: {
//                 $gte: startTime,
//                 $lte: endTime,
//               },
//               ...vehicleFilter,
//             },
//           },
//         },

//         // 2. Get full driver details
//         {
//           $lookup: {
//             from: "users",
//             localField: "driverId",
//             foreignField: "_id",
//             as: "driver",
//           },
//         },
//         {
//           $unwind: "$driver",
//         },

//         // 3. Get confirmed booking summary
//         {
//           $lookup: {
//             from: Booking.collection.name,
//             let: { rideId: "$_id" },
//             pipeline: [
//               {
//                 $match: {
//                   $expr: {
//                     $and: [
//                       { $eq: ["$rideId", "$$rideId"] },
//                       { $eq: ["$bookingStatus", "confirmed"] },
//                     ],
//                   },
//                 },
//               },
//               {
//                 $group: {
//                   _id: null,
//                   bookingCount: { $sum: 1 },
//                   seatsBooked: { $sum: "$seatsBooked" },
//                 },
//               },
//             ],
//             as: "bookingSummary",
//           },
//         },

//         // 4. Calculate booking summary
//         {
//           $addFields: {
//             confirmedBookings: {
//               $ifNull: [
//                 { $arrayElemAt: ["$bookingSummary.bookingCount", 0] },
//                 0,
//               ],
//             },
//             bookedSeats: {
//               $ifNull: [
//                 { $arrayElemAt: ["$bookingSummary.seatsBooked", 0] },
//                 0,
//               ],
//             },
//           },
//         },

//         // 5. Get all confirmed bookings and passenger details
//         {
//           $lookup: {
//             from: Booking.collection.name,
//             let: { rideId: "$_id" },
//             pipeline: [
//               {
//                 $match: {
//                   $expr: {
//                     $and: [
//                       { $eq: ["$rideId", "$$rideId"] },
//                       { $eq: ["$bookingStatus", "confirmed"] },
//                     ],
//                   },
//                 },
//               },
//               {
//                 $lookup: {
//                   from: "users",
//                   localField: "passengerId",
//                   foreignField: "_id",
//                   as: "passenger",
//                 },
//               },
//               {
//                 $unwind: {
//                   path: "$passenger",
//                   preserveNullAndEmptyArrays: true,
//                 },
//               },
//               {
//                 $project: {
//                   _id: 1,
//                   passengerId: 1,
//                   seatsBooked: 1,
//                   fare: 1,
//                   bookingStatus: 1,
//                   confirmedAt: 1,
//                   passenger: {
//                     _id: "$passenger._id",
//                     name: "$passenger.name",
//                     email: "$passenger.email",
//                     phone: "$passenger.phone",
//                     image: "$passenger.image",
//                     role: "$passenger.role",
//                     isVerified: "$passenger.isVerified",
//                   },
//                 },
//               },
//             ],
//             as: "bookedUsers",
//           },
//         },

//         // 6. Final response
//         {
//           $project: {
//             driverId: 1,
//             journeyRequestId: 1,
//             pickupLocation: 1,
//             dropLocation: 1,
//             routePath: 1,
//             departureTime: 1,
//             estimatedDurationMinutes: 1,
//             vehicleType: 1,
//             vehicleNumber: 1,
//             vehicleModel: 1,
//             totalPassengerSeats: 1,
//             availableSeats: 1,
//             pricePerSeat: 1,
//             status: 1,
//             pickupDistance: 1,
//             confirmedBookings: 1,
//             bookedSeats: 1,

//             // Driver profile
//             driver: {
//               _id: "$driver._id",
//               name: "$driver.name",
//               email: "$driver.email",
//               phone: "$driver.phone",
//               image: "$driver.image",
//               role: "$driver.role",
//               isVerified: "$driver.isVerified",
//             },

//             // Other confirmed passengers
//             bookedUsers: 1,
//           },
//         },
//       ]);

//       // =========================================
//       // B. FILTER BY DROP LOCATION
//       // =========================================

//       const matchingRides = matchingRidesRaw.filter((ride) => {
//         if (!ride.dropLocation?.coordinates) return false;

//         const distance = calculateDistanceKm(
//           dropCoordinates,
//           ride.dropLocation.coordinates,
//         );

//         ride.dropDistance = distance * 1000;

//         return distance <= 10;
//       });

//       console.log("Matching rides found:", matchingRides.length);

//       // =========================================
//       // B. NEARBY AVAILABLE DRIVERS
//       // =========================================

//       const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

//       const nearbyDrivers = await DriverAvailability.aggregate([
//         {
//           $geoNear: {
//             near: {
//               type: "Point",
//               coordinates: pickupCoordinates,
//             },
//             key: "currentLocation",
//             distanceField: "distance",
//             maxDistance: SEARCH_RADIUS_METERS,
//             spherical: true,
//             query: {
//               driverId: { $ne: passengerId },
//               isAvailable: true,
//               totalSeats: { $gte: seats },
//               lastActiveAt: { $gte: thirtyMinutesAgo },
//             },
//           },
//         },
//         {
//           $lookup: {
//             from: "rides",
//             let: { driverId: "$driverId" },
//             pipeline: [
//               {
//                 $match: {
//                   $expr: {
//                     $and: [
//                       { $eq: ["$driverId", "$$driverId"] },
//                       {
//                         $in: ["$status", ["scheduled", "ongoing"]],
//                       },
//                     ],
//                   },
//                 },
//               },
//               { $limit: 1 },
//             ],
//             as: "activeRide",
//           },
//         },
//         // Exclude drivers who already have an active ride
//         {
//           $match: {
//             activeRide: { $size: 0 },
//           },
//         },
//         {
//           $lookup: {
//             from: "users",
//             localField: "driverId",
//             foreignField: "_id",
//             as: "driver",
//           },
//         },
//         {
//           $unwind: "$driver",
//         },
//         {
//           $lookup: {
//             from: "driverapplications",
//             localField: "driverId",
//             foreignField: "userId",
//             as: "driverApplication",
//           },
//         },
//         {
//           $unwind: "$driverApplication",
//         },
//         {
//           $project: {
//             _id: 1,
//             driverId: 1,
//             currentLocation: 1,
//             totalSeats: 1,
//             distance: 1,
//             lastActiveAt: 1,
//             driver: {
//               _id: "$driver._id",
//               name: "$driver.name",
//               image: "$driver.image",
//               phone: "$driver.phone",
//               isVerified: "$driver.isVerified",
//             },
//             driverApplication: {
//               vehicleType: "$driverApplication.vehicleType",
//               vehicleModel: "$driverApplication.vehicleModel",
//               vehicleNumber: "$driverApplication.vehicleNumber",
//             },
//           },
//         },
//       ]);

//       console.log("Total availability:",
//   await DriverAvailability.countDocuments()
// );

// console.log("Available drivers:",
//   await DriverAvailability.countDocuments({
//     isAvailable: true,
//   })
// );

// console.log("Recently active drivers:",
//   await DriverAvailability.countDocuments({
//     lastActiveAt: { $gte: thirtyMinutesAgo },
//   })
// );

// console.log("Available and recently active:",
//   await DriverAvailability.countDocuments({
//     isAvailable: true,
//     lastActiveAt: { $gte: thirtyMinutesAgo },
//   })
// );

// const nearbyDriver = await DriverAvailability.aggregate([
//   {
//     $geoNear: {
//       near: {
//         type: "Point",
//         coordinates: pickupCoordinates,
//       },
//       key: "currentLocation",
//       distanceField: "distance",
//       maxDistance: SEARCH_RADIUS_METERS,
//       spherical: true,
//     },
//   },
// ]);

// console.log("GeoNear result:", nearbyDriver);

// const activeRide = await Ride.find({
//   driverId: nearbyDriver[0].driverId,
//   status: { $in: ["scheduled", "ongoing"] },
// });

// console.log("Active rides:", activeRide);

//       // =========================================
//       // C. FINAL RESPONSE
//       // =========================================

//       return res.status(httpStatusCode.OK).json({
//         success: true,
//         message: "Journey search completed successfully.",

//         data: {
//           matchingRides,
//           nearbyDrivers,
//         },

//         counts: {
//           matchingRides: matchingRides.length,
//           nearbyDrivers: nearbyDrivers.length,
//           total: matchingRides.length + nearbyDrivers.length,
//         },

//         searchCriteria: {
//           pickupCoordinates,
//           dropCoordinates,
//           pickupAddress,
//           dropAddress,
//           departureTime: departure,
//           startTime,
//           endTime,
//           vehicleType,
//           seatsRequired: seats,
//           totalFare,
//           totalDiscountedFare,
//         },
//       });
//     } catch (error) {
//       console.error("Search journeys error:", error);

//       return res.status(httpStatusCode.SERVER_ERROR).json({
//         success: false,
//         message: "Failed to search journeys.",
//         error: error.message,
//       });
//     }
//   },
// };

// module.exports = journeyController;

const mongoose = require("mongoose");
const axios = require("axios");
const turf = require("@turf/turf");

const Ride = require("../../models/Ride");
const Booking = require("../../models/Booking");
const DriverAvailability = require("../../models/DriverAvailability");
const JourneyRequest = require("../../models/RideRequest");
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

// const calculateDistanceKm = (coordinates1, coordinates2) => {
//   const toRadians = (degree) => (degree * Math.PI) / 180;

//   const [longitude1, latitude1] = coordinates1;
//   const [longitude2, latitude2] = coordinates2;

//   const latitudeDifference = toRadians(latitude2 - latitude1);
//   const longitudeDifference = toRadians(longitude2 - longitude1);

//   const a =
//     Math.sin(latitudeDifference / 2) ** 2 +
//     Math.cos(toRadians(latitude1)) *
//       Math.cos(toRadians(latitude2)) *
//       Math.sin(longitudeDifference / 2) ** 2;

//   return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
// };

const journeyController = {
  async searchJourneys(req, res) {
    try {
      // =========================================
      // 1. VALIDATE PASSENGER
      // =========================================

      if (!mongoose.Types.ObjectId.isValid(req.user.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid passenger ID.",
        });
      }

      const passengerId = new mongoose.Types.ObjectId(req.user.id);

      // =========================================
      // 2. REQUEST DATA
      // =========================================

      const {
        pickupCoordinates,
        dropCoordinates,
        departureTime,
        vehicleType = "any",
        seatsRequired = 1,
      } = req.body;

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

      const seats = Number(seatsRequired);

      if (!Number.isInteger(seats) || seats < 1) {
        return res.status(400).json({
          success: false,
          message: "Seats required must be a positive integer.",
        });
      }

      // =========================================
      // 3. REVERSE GEOCODING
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
                "User-Agent": "SanchariRideApp/1.0",
              },
              timeout: 10000,
            },
          );

          return response.data.display_name || "Location unavailable";
        } catch (error) {
          console.error("Reverse geocoding error:", error.message);
          return "Location unavailable";
        }
      };

      const [pickupAddress, dropAddress] = await Promise.all([
        getAddress(pickupCoordinates),
        getAddress(dropCoordinates),
      ]);

      // =========================================
      // 4. DEPARTURE WINDOW
      // =========================================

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

      // =========================================
      // 5. FARE CALCULATION
      // =========================================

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

      console.log("distanceInKm in search controller", distanceInKm);
      
      // =========================================
      // 6. VEHICLE FILTER
      // =========================================

      const vehicleFilter = vehicleType !== "any" ? { vehicleType } : {};

      // =========================================
      // 7. OSRM ROAD ROUTE
      // =========================================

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

      // =========================================
      // 8. PASSENGER ROUTE
      // =========================================

      const passengerRouteCoordinates = await getRoadRoute(
        pickupCoordinates,
        dropCoordinates,
      );

      
      console.log("passenger Route Coordinates", passengerRouteCoordinates);
      

      // =========================================
      // 9. ROUTE OVERLAP FUNCTION
      // =========================================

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
            return { isMatch: false, reason: "Invalid route coordinates" };
          }

          const existingRoute = turf.lineString(existingRouteCoordinates);
          const searchingRoute = turf.lineString(searchingRouteCoordinates);

          const pickupPoint = turf.point(searchingPickup);
          const dropPoint = turf.point(searchingDrop);

          const MAX_DISTANCE_KM = 2;
          const MIN_OVERLAP_PERCENTAGE = 70;

          // 1. Find passenger pickup and drop on existing route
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

          // 2. Both endpoints must be close to existing route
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

          // 3. Passenger must travel in the same direction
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

          // 4. Calculate passenger route length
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
          const isMatch = overlapPercentage >= MIN_OVERLAP_PERCENTAGE;

          console.log("========== ROUTE OVERLAP DEBUG ==========");
          console.log({
            routeLength,
            totalPoints,
            overlappingPoints,
            overlapPercentage: overlapPercentage.toFixed(2),
            pickupDistance: pickupDistance.toFixed(2),
            dropDistance: dropDistance.toFixed(2),
            isMatch,
          });

          return {
            isMatch,
            overlapPercentage,
            pickupDistance,
            dropDistance,
          };
        } catch (error) {
          console.error("Route overlap calculation error:", error.message);

          return {
            isMatch: false,
            reason: error.message,
          };
        }
      };

      
      console.log("check Route Overlap", checkRouteOverlap);
      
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
            // maxDistance: SEARCH_RADIUS_METERS,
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
            from: "driverapplications",
            localField: "driverId",
            foreignField: "userId",
            as: "driverApplication",
          },
        },

        {
          $unwind: "$driverApplication",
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

      // console.log("========== MATCHING RIDES DEBUG ==========");
      // console.log("Raw matching rides:", matchingRidesRaw.length);

      matchingRidesRaw.forEach((ride) => {
        console.log({
          rideId: ride._id,
          status: ride.status,
          pickup: ride.pickupLocation,
          drop: ride.dropLocation,
          availableSeats: ride.availableSeats,
          departureTime: ride.departureTime,
          pickupDistance: ride.pickupDistance,
          hasRoutePath: !!ride.routePath?.coordinates?.length,
        });
      });

      // =========================================
      // B. FILTER SCHEDULED RIDES BY ROUTE OVERLAP
      // =========================================

      const matchingRideResults = await Promise.all(
        matchingRidesRaw.map(async (ride) => {
          try {
            let existingRouteCoordinates = ride.routePath?.coordinates;

            // Generate route if the ride has no saved route
            if (
              !existingRouteCoordinates ||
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

      // console.log("Route overlap matches:", matchingRides.length);
      // console.log(
      //   "Rejected by overlap:",
      //   matchingRidesRaw.length - matchingRides.length,
      // );

      // =========================================
      // C. ROUTEMATE / PASSENGER OVERLAP SEARCH
      // =========================================

      // const existingRequests = await JourneyRequest.aggregate([
      //   {
      //     $geoNear: {
      //       near: {
      //         type: "Point",
      //         coordinates: pickupCoordinates,
      //       },
      //       key: "pickupLocation",
      //       distanceField: "pickupDistance",
      //       maxDistance: SEARCH_RADIUS_METERS,
      //       spherical: true,
      //       query: {
      //         passengerId: { $ne: passengerId },
      //         departureTime: {
      //           $gte: startTime,
      //           $lte: endTime,
      //         },
      //       },
      //     },
      //   },

      //   {
      //     $lookup: {
      //       from: "users",
      //       localField: "passengerId",
      //       foreignField: "_id",
      //       as: "passenger",
      //     },
      //   },

      //   {
      //     $unwind: "$passenger",
      //   },

      //   {
      //     $project: {
      //       passengerId: 1,
      //       pickupLocation: 1,
      //       dropLocation: 1,
      //       departureTime: 1,
      //       seatsRequired: 1,
      //       status: 1,
      //       pickupDistance: 1,

      //       passenger: {
      //         _id: "$passenger._id",
      //         name: "$passenger.name",
      //         email: "$passenger.email",
      //         phone: "$passenger.phone",
      //         image: "$passenger.image",
      //       },
      //     },
      //   },

      //   { $limit: 50 },
      // ]);

      // =========================================
      // D. FILTER JOURNEY REQUESTS BY OVERLAP
      // =========================================

      // const routeMateResults = await Promise.all(
      //   existingRequests.map(async (request) => {
      //     try {
      //       const existingPickup = request.pickupLocation.coordinates;

      //       const existingDrop = request.dropLocation.coordinates;

      //       const existingRouteCoordinates = await getRoadRoute(
      //         existingPickup,
      //         existingDrop,
      //       );

      //       const overlap = checkRouteOverlap(
      //         existingRouteCoordinates,
      //         passengerRouteCoordinates,
      //         pickupCoordinates,
      //         dropCoordinates,
      //       );

      //       if (!overlap.isMatch) {
      //         return null;
      //       }

      //       return {
      //         ...request,
      //         ...overlap,
      //       };
      //     } catch (error) {
      //       console.error("RouteMate route error:", request._id, error.message);

      //       return null;
      //     }
      //   }),
      // );

      // const routeMates = routeMateResults
      //   .filter(Boolean)
      //   .sort((a, b) => b.overlapPercentage - a.overlapPercentage);

      // =========================================
      // E. NEARBY AVAILABLE DRIVERS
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
            // maxDistance: SEARCH_RADIUS_METERS,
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

        {
          $project: {
            _id: 1,
            driverId: 1,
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

      // =========================================
      // F. FINAL RESPONSE
      // =========================================

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Journey search completed successfully.",

        data: {
          matchingRides,
          nearbyDrivers,
          // routeMates,
        },

        counts: {
          matchingRides: matchingRides.length,
          nearbyDrivers: nearbyDrivers.length,
          // routeMates: routeMates.length,

          total:
            matchingRides.length + nearbyDrivers.length,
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
          totalDiscountedFare,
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
