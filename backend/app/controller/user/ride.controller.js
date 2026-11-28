const mongoose = require("mongoose");

const Ride = require("../../models/Ride");
const RideRequest = require("../../models/RideRequest");
const Booking = require("../../models/Booking");
const User = require("../../models/user");

const MAX_ROUTE_DISTANCE_KM = 2;

// --------------------------------------------------
// ROUTE MATCHING HELPERS
// --------------------------------------------------

// Distance between two coordinates in kilometres.
const distanceBetween = (a, b) => {
  const toRad = (value) => (value * Math.PI) / 180;

  const [lon1, lat1] = a;
  const [lon2, lat2] = b;

  const R = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const value =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
};

// Find the closest position of a point on a route segment.
const pointToSegment = (point, start, end) => {
  const lat = (point[1] * Math.PI) / 180;
  const longitudeScale = 111.32 * Math.cos(lat);
  const latitudeScale = 110.574;

  const toXY = (coordinate) => ({
    x: (coordinate[0] - point[0]) * longitudeScale,
    y: (coordinate[1] - point[1]) * latitudeScale,
  });

  const a = toXY(start);
  const b = toXY(end);

  const dx = b.x - a.x;
  const dy = b.y - a.y;

  const lengthSquared = dx * dx + dy * dy;

  let t = 0;

  if (lengthSquared > 0) {
    t = -(a.x * dx + a.y * dy) / lengthSquared;
    t = Math.max(0, Math.min(1, t));
  }

  const closestX = a.x + t * dx;
  const closestY = a.y + t * dy;

  return {
    distance: Math.sqrt(closestX * closestX + closestY * closestY),
    progress: t,
  };
};

// Find the closest point on the entire driver's route.
// Also calculate how far along the route that point is.
const findPointOnRoute = (point, routeCoordinates) => {
  let bestMatch = null;
  let travelledDistance = 0;

  for (let i = 0; i < routeCoordinates.length - 1; i++) {
    const start = routeCoordinates[i];
    const end = routeCoordinates[i + 1];

    const segmentLength = distanceBetween(start, end);

    const result = pointToSegment(point, start, end);

    if (!bestMatch || result.distance < bestMatch.distance) {
      bestMatch = {
        distance: result.distance,
        routeDistance: travelledDistance + segmentLength * result.progress,
      };
    }

    travelledDistance += segmentLength;
  }

  return bestMatch;
};

// Check if coordinates are valid [longitude, latitude].
const isValidCoordinates = (coordinates) => {
  return (
    Array.isArray(coordinates) &&
    coordinates.length === 2 &&
    Number.isFinite(coordinates[0]) &&
    Number.isFinite(coordinates[1]) &&
    coordinates[0] >= -180 &&
    coordinates[0] <= 180 &&
    coordinates[1] >= -90 &&
    coordinates[1] <= 90
  );
};

// Validate the complete route geometry.
const isValidRoute = (coordinates) => {
  return (
    Array.isArray(coordinates) &&
    coordinates.length >= 2 &&
    coordinates.every(isValidCoordinates)
  );
};

// --------------------------------------------------
// RIDE CONTROLLER
// --------------------------------------------------

const rideController = {
  // ================================================
  // 1. DRIVER CREATES A RIDE
  // ================================================

  // async createRide(req, res) {
  //   try {
  //     const driverId = req.user.id;

  //     const {
  //       journeyRequestId,
  //       pickupLocation,
  //       dropLocation,
  //       routeCoordinates,
  //       departureTime,
  //       estimatedDurationMinutes,
  //       vehicleType,
  //       vehicleNumber,
  //       vehicleModel,
  //       totalPassengerSeats,
  //       pricePerSeat,
  //     } = req.body;

  //     // Validate required fields
  //     if (
  //       !journeyRequestId ||
  //       !mongoose.Types.ObjectId.isValid(journeyRequestId) ||
  //       !pickupLocation?.address ||
  //       !isValidCoordinates(pickupLocation.coordinates) ||
  //       !dropLocation?.address ||
  //       !isValidCoordinates(dropLocation.coordinates) ||
  //       !isValidRoute(routeCoordinates) ||
  //       !departureTime ||
  //       !vehicleType ||
  //       !vehicleNumber ||
  //       !vehicleModel ||
  //       totalPassengerSeats === undefined ||
  //       pricePerSeat === undefined ||
  //       estimatedDurationMinutes === undefined
  //     ) {
  //       return res.status(400).json({
  //         status: false,
  //         message: "Please provide valid ride details.",
  //       });
  //     }

  //     // Find driver
  //     const driver = await User.findById(driverId);

  //     if (!driver) {
  //       return res.status(404).json({
  //         status: false,
  //         message: "Driver not found.",
  //       });
  //     }

  //     // Verify driver
  //     if (
  //       driver.role !== "driver" ||
  //       !driver.isVerified ||
  //       !driver.isActive
  //     ) {
  //       return res.status(403).json({
  //         status: false,
  //         message: "Only verified and active drivers can publish rides.",
  //       });
  //     }

  //     // Convert values
  //     const departure = new Date(departureTime);
  //     const seats = Number(totalPassengerSeats);
  //     const fare = Number(pricePerSeat);
  //     const duration = Number(estimatedDurationMinutes);

  //     // Validate departure time
  //     if (
  //       Number.isNaN(departure.getTime()) ||
  //       departure <= new Date()
  //     ) {
  //       return res.status(400).json({
  //         status: false,
  //         message: "Please select a future departure time.",
  //       });
  //     }

  //     // Validate seats, fare and duration
  //     if (
  //       !Number.isInteger(seats) ||
  //       seats < 1 ||
  //       !Number.isFinite(fare) ||
  //       fare < 0 ||
  //       !Number.isInteger(duration) ||
  //       duration < 1
  //     ) {
  //       return res.status(400).json({
  //         status: false,
  //         message: "Invalid seat capacity, fare or duration.",
  //       });
  //     }

  //     // Vehicle seat validation
  //     if (
  //       ["bike", "scooter"].includes(vehicleType) &&
  //       seats > 1
  //     ) {
  //       return res.status(400).json({
  //         status: false,
  //         message: "Bike and scooter journeys can have only one passenger.",
  //       });
  //     }

  //     // Create ride
  //     const ride = await Ride.create({
  //       driverId,
  //       journeyRequestId,

  //       pickupLocation,
  //       dropLocation,

  //       routePath: {
  //         type: "LineString",
  //         coordinates: routeCoordinates,
  //       },

  //       departureTime: departure,
  //       estimatedDurationMinutes: duration,

  //       vehicleType,
  //       vehicleNumber,
  //       vehicleModel,

  //       totalPassengerSeats: seats,
  //       availableSeats: seats,

  //       pricePerSeat: fare,
  //     });

  //     return res.status(201).json({
  //       status: true,
  //       message: "Ride published successfully.",
  //       data: ride,
  //     });

  //   } catch (error) {
  //     console.error("Create Ride Error:", error);

  //     return res.status(500).json({
  //       status: false,
  //       message: error.message,
  //     });
  //   }
  // },

  // ================================================
  // 2. PASSENGER SEARCHES AVAILABLE RIDES
  // ================================================

  // async searchRides(req, res) {
  //   try {
  //     const passengerId = req.user.id;

  //     console.log(passengerId);

  //     const {
  //       pickupLocation,
  //       dropLocation,
  //       dateRange,
  //       passengers = 1,
  //       vehicleType,
  //       sortBy = "time",
  //     } = req.body;

  //     // 1. Validate request
  //     if (
  //       !isValidCoordinates(pickupLocation?.coordinates) ||
  //       !isValidCoordinates(dropLocation?.coordinates) ||
  //       !dateRange?.start ||
  //       !dateRange?.end
  //     ) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Pickup, destination and travel date are required.",
  //       });
  //     }

  //     const seats = Number(passengers);

  //     if (!Number.isInteger(seats) || seats < 1) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Invalid passenger count.",
  //       });
  //     }

  //     const startDate = new Date(dateRange.start);
  //     const endDate = new Date(dateRange.end);

  //     if (
  //       Number.isNaN(startDate.getTime()) ||
  //       Number.isNaN(endDate.getTime()) ||
  //       startDate >= endDate
  //     ) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Invalid travel date range.",
  //       });
  //     }

  //     const pickupCoordinates = pickupLocation.coordinates;
  //     const dropCoordinates = dropLocation.coordinates;

  //     // 2. Find rides matching the requested date
  //     const rideFilter = {
  //       driverId: { $ne: passengerId },
  //       status: "scheduled",
  //       availableSeats: { $gte: seats },
  //       departureTime: {
  //         $gte: startDate,
  //         $lt: endDate,
  //       },
  //       ...(vehicleType ? { vehicleType } : {}),
  //     };

  //     const rides = await Ride.aggregate([
  //       {
  //         $match: {
  //           status: "scheduled",
  //         },
  //       },
  //       {
  //         $lookup: {
  //           from: "users",
  //           localField: "driverId",
  //           foreignField: "_id",
  //           as: "driver",
  //         },
  //       },
  //       {
  //         $unwind: "$driver",
  //       },
  //     ]);

  //     const rideMap = new Map(rides.map((ride) => [ride._id.toString(), ride]));

  //     // 3. Match passenger's requested route against
  //     // the driver's route.
  //     const matchingRouteRides = [];

  //     for (const ride of rides) {
  //       const routeCoordinates = ride.routePath?.coordinates;

  //       if (!isValidRoute(routeCoordinates)) {
  //         continue;
  //       }

  //       const pickupMatch = findPointOnRoute(
  //         pickupCoordinates,
  //         routeCoordinates,
  //       );

  //       const dropMatch = findPointOnRoute(dropCoordinates, routeCoordinates);

  //       if (!pickupMatch || !dropMatch) {
  //         continue;
  //       }

  //       if (
  //         pickupMatch.distance > MAX_ROUTE_DISTANCE_KM ||
  //         dropMatch.distance > MAX_ROUTE_DISTANCE_KM
  //       ) {
  //         continue;
  //       }

  //       // Pickup must come before drop.
  //       if (pickupMatch.routeDistance >= dropMatch.routeDistance) {
  //         continue;
  //       }

  //       matchingRouteRides.push({
  //         ride,
  //         pickupMatch,
  //         dropMatch,
  //       });
  //     }

  //     // 4. Find already-confirmed passenger bookings
  //     const bookings = await Booking.find({
  //       bookingStatus: "confirmed",
  //     })
  //       .populate({
  //         path: "rideId",
  //         populate: {
  //           path: "driverId",
  //           select: "name email profileImage",
  //         },
  //       })
  //       .populate("passengerId", "name email profileImage")
  //       .lean();

  //     const matchingPassengers = [];

  //     for (const booking of bookings) {
  //       const ride = booking.rideId;

  //       if (!ride) continue;

  //       // Only consider rides that passed route/date checks.
  //       const matchingRide = rideMap.get(ride._id.toString());

  //       if (!matchingRide) continue;

  //       const routeData = matchingRouteRides.find(
  //         (item) => item.ride._id.toString() === ride._id.toString(),
  //       );

  //       if (!routeData) continue;

  //       // Don't show the searching passenger.
  //       if (booking.passengerId?._id?.toString() === passengerId.toString()) {
  //         continue;
  //       }

  //       const routeCoordinates = ride.routePath?.coordinates;

  //       // Find existing passenger's pickup/drop on route.
  //       const bookedPickup = findPointOnRoute(
  //         booking.pickupLocation?.coordinates,
  //         routeCoordinates,
  //       );

  //       const bookedDrop = findPointOnRoute(
  //         booking.dropLocation?.coordinates,
  //         routeCoordinates,
  //       );

  //       if (!bookedPickup || !bookedDrop) {
  //         continue;
  //       }

  //       if (
  //         bookedPickup.distance > MAX_ROUTE_DISTANCE_KM ||
  //         bookedDrop.distance > MAX_ROUTE_DISTANCE_KM
  //       ) {
  //         continue;
  //       }

  //       if (bookedPickup.routeDistance >= bookedDrop.routeDistance) {
  //         continue;
  //       }

  //       // Check whether the existing passenger's
  //       // journey overlaps the searching passenger's journey.
  //       const requestedPickup = routeData.pickupMatch.routeDistance;

  //       const requestedDrop = routeData.dropMatch.routeDistance;

  //       const existingPickup = bookedPickup.routeDistance;

  //       const existingDrop = bookedDrop.routeDistance;

  //       const hasOverlap =
  //         existingPickup < requestedDrop && existingDrop > requestedPickup;

  //       if (!hasOverlap) continue;

  //       const distance = requestedDrop - requestedPickup;

  //       const distanceScore =
  //         routeData.pickupMatch.distance + routeData.dropMatch.distance;

  //       matchingPassengers.push({
  //         bookingId: booking._id,

  //         passenger: booking.passengerId,

  //         ride: {
  //           _id: matchingRide._id,
  //           driver: matchingRide.driverId,
  //           vehicleType: matchingRide.vehicleType,
  //           vehicleNumber: matchingRide.vehicleNumber,
  //           vehicleModel: matchingRide.vehicleModel,
  //           departureTime: matchingRide.departureTime,
  //           availableSeats: matchingRide.availableSeats,
  //           pricePerSeat: matchingRide.pricePerSeat,
  //         },

  //         journey: {
  //           pickupLocation: booking.pickupLocation,
  //           dropLocation: booking.dropLocation,
  //         },

  //         matchDetails: {
  //           matchType: "partial",
  //           journeyDistanceKm: Number(distance.toFixed(2)),
  //           routeFitScore: Math.max(
  //             0,
  //             Math.round(100 - (distanceScore / MAX_ROUTE_DISTANCE_KM) * 50),
  //           ),
  //         },
  //       });
  //     }

  //     // 5. If existing booked passengers are found,
  //     // show RouteMates first.
  //     if (matchingPassengers.length > 0) {
  //       if (sortBy === "time") {
  //         matchingPassengers.sort(
  //           (a, b) =>
  //             new Date(a.ride.departureTime) - new Date(b.ride.departureTime),
  //         );
  //       } else if (sortBy === "match") {
  //         matchingPassengers.sort(
  //           (a, b) =>
  //             b.matchDetails.routeFitScore - a.matchDetails.routeFitScore,
  //         );
  //       }

  //       return res.status(200).json({
  //         success: true,
  //         resultType: "ROUTEMATES",
  //         message: "Existing RouteMates found successfully.",
  //         count: matchingPassengers.length,
  //         data: matchingPassengers,
  //       });
  //     }

  //     // 6. No booked passengers found.
  //     // Return available drivers instead.
  //     const availableDrivers = matchingRouteRides.map(
  //       ({ ride, pickupMatch, dropMatch }) => {
  //         const distance = dropMatch.routeDistance - pickupMatch.routeDistance;

  //         const distanceScore = pickupMatch.distance + dropMatch.distance;

  //         return {
  //           ...ride,

  //           matchDetails: {
  //             matchType: "driver",
  //             pickupDistanceKm: Number(pickupMatch.distance.toFixed(2)),
  //             dropDistanceKm: Number(dropMatch.distance.toFixed(2)),
  //             journeyDistanceKm: Number(distance.toFixed(2)),
  //             routeFitScore: Math.max(
  //               0,
  //               Math.round(100 - (distanceScore / MAX_ROUTE_DISTANCE_KM) * 50),
  //             ),
  //           },

  //           requestedSeats: seats,
  //           totalFare: ride.pricePerSeat * seats,
  //         };
  //       },
  //     );

  //     // 7. Sort available drivers.
  //     if (sortBy === "price") {
  //       availableDrivers.sort((a, b) => a.totalFare - b.totalFare);
  //     } else if (sortBy === "match") {
  //       availableDrivers.sort(
  //         (a, b) => b.matchDetails.routeFitScore - a.matchDetails.routeFitScore,
  //       );
  //     } else {
  //       availableDrivers.sort(
  //         (a, b) => new Date(a.departureTime) - new Date(b.departureTime),
  //       );
  //     }

  //     // 8. Return driver list or empty response.
  //     return res.status(200).json({
  //       success: true,
  //       resultType: availableDrivers.length ? "DRIVERS" : "EMPTY",
  //       message: availableDrivers.length
  //         ? "Available drivers found."
  //         : "No RouteMates or drivers found for this route.",
  //       count: availableDrivers.length,
  //       data: availableDrivers,
  //     });
  //   } catch (error) {
  //     console.error("Search rides error:", error);

  //     return res.status(500).json({
  //       success: false,
  //       message: error.message,
  //     });
  //   }
  // },

  // ================================================
  // 3. PASSENGER VIEWS RIDE DETAILS
  // ================================================

  // async getRideDetails(req, res) {
  //   try {
  //     const { rideId } = req.params;

  //     if (!mongoose.isValidObjectId(rideId)) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Invalid ride ID.",
  //       });
  //     }

  //     const ride = await Ride.aggregate([
  //       {
  //         $match: {
  //           _id: new mongoose.Types.ObjectId(rideId),
  //         },
  //       },
  //       {
  //         $lookup: {
  //           from: "users",
  //           localField: "driverId",
  //           foreignField: "_id",
  //           as: "driverId",
  //         },
  //       },
  //       {
  //         $unwind: {
  //           path: "$driverId",
  //           preserveNullAndEmptyArrays: true,
  //         },
  //       },
  //       {
  //         $project: {
  //           "driverId.name": 1,
  //           "driverId.email": 1,
  //           "driverId.profileImage": 1,
  //           // Include all other ride fields
  //           pickupLocation: 1,
  //           dropLocation: 1,
  //           departureTime: 1,
  //           vehicleType: 1,
  //           vehicleNumber: 1,
  //           vehicleModel: 1,
  //           pricePerSeat: 1,
  //           status: 1,
  //         },
  //       },
  //     ]);

  //     const rideData = ride[0];

  //     if (!rideData) {
  //       return res.status(404).json({
  //         success: false,
  //         message: "Ride not found.",
  //       });
  //     }

  //     return res.status(200).json({
  //       success: true,
  //       message: "Ride details fetched successfully.",
  //       data: ride,
  //     });
  //   } catch (error) {
  //     return res.status(500).json({
  //       success: false,
  //       message: error.message,
  //     });
  //   }
  // },

  // ================================================
  // 4. PASSENGER SENDS RIDE REQUEST
  // ================================================

  async createRideRequest(req, res) {
    try {
    const passengerId = req.user.id;

    const {
      driverId,
      rideId,
      pickupLocation,
      dropLocation,
      seatsRequested,
      fare,
    } = req.body;

    // 1. Validate request
    if (
      !mongoose.isValidObjectId(driverId) ||
      (rideId && !mongoose.isValidObjectId(rideId)) ||
      !pickupLocation?.address ||
      !dropLocation?.address ||
      !Array.isArray(pickupLocation?.coordinates) ||
      !Array.isArray(dropLocation?.coordinates) ||
      pickupLocation.coordinates.length !== 2 ||
      dropLocation.coordinates.length !== 2 ||
      !pickupLocation.coordinates.every(Number.isFinite) ||
      !dropLocation.coordinates.every(Number.isFinite) ||
      !Number.isInteger(seatsRequested) ||
      seatsRequested < 1 ||
      !Number.isFinite(fare) ||
      fare < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid ride details.",
      });
    }

    // 2. Check driver
    const driver = await User.findById(driverId);

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver not found.",
      });
    }

    // 3. Check driver online and seat availability
    const availability = await DriverAvailability.findOne({
      driverId,
    });

    if (!availability || !availability.isAvailable) {
      return res.status(400).json({
        success: false,
        message: "Driver is currently offline.",
      });
    }

    if (availability.totalSeats < seatsRequested) {
      return res.status(400).json({
        success: false,
        message: "Not enough seats available.",
      });
    }

    let existingPassengers = [];

    // 4. If joining an existing ride
    if (rideId) {
      const ride = await Ride.findById(rideId);

      if (!ride) {
        return res.status(404).json({
          success: false,
          message: "Ride not found.",
        });
      }

      // Ensure selected ride belongs to selected driver
      if (String(ride.driverId) !== String(driverId)) {
        return res.status(400).json({
          success: false,
          message: "This ride does not belong to the selected driver.",
        });
      }

      // Find existing confirmed passengers
      const bookings = await Booking.find({
        rideId,
        status: "confirmed",
      }).select("passengerId");

      existingPassengers = [
        ...new Set(
          bookings
            .map((booking) => String(booking.passengerId))
            .filter((id) => id !== String(passengerId))
        ),
      ];
    }

    // 5. Create ride request
    const rideRequest = await RideRequest.create({
      passengerId,
      driverId,
      rideId: rideId || null,
      pickupLocation,
      dropLocation,
      seatsRequested,
      fare,
    });

    // 6. Socket.IO notifications
    const io = req.app.get("io");

    if (io) {
      const notification = {
        requestId: rideRequest._id,
        passengerId,
        driverId,
        rideId: rideId || null,
        seatsRequested,
        fare,
        message: rideId
          ? "A new passenger wants to join your ride."
          : "You have received a new ride booking request.",
        type: rideId
          ? "NEW_PASSENGER_REQUEST"
          : "NEW_RIDE_REQUEST",
      };

      // Notify driver
      io.to(`user:${driverId}`).emit(
        "rideRequestReceived",
        notification
      );

      // Notify existing passengers only for a booked ride
      if (rideId) {
        existingPassengers.forEach((existingPassengerId) => {
          io.to(`user:${existingPassengerId}`).emit(
            "newPassengerJoinedRequest",
            {
              ...notification,
              message: "Someone has requested to join your ride.",
            }
          );
        });
      }
    }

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
    });
  }
  },

  // ================================================
  // 5. DRIVER ACCEPTS OR REJECTS REQUEST
  // ================================================

  async respondRideRequest(req, res) {
    try {
      const driverId = req.user.id;
      const { requestId } = req.params;
      const { status } = req.body;

      if (!mongoose.isValidObjectId(requestId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid request ID.",
        });
      }

      if (!["accepted", "rejected"].includes(status)) {
        return res.status(400).json({
          status: false,
          message: "Status must be accepted or rejected.",
        });
      }

      const updatedRequest = await RideRequest.findOneAndUpdate(
        {
          _id: requestId,
          driverId,
          status: "pending",
        },
        {
          $set: {
            status,
            respondedAt: new Date(),
          },
        },
        { new: true },
      );

      if (!updatedRequest) {
        return res.status(404).json({
          success: false,
          message: "Pending ride request not found.",
        });
      }

      return res.status(200).json({
        success: true,
        message: `Ride request ${status} successfully.`,
        data: updatedRequest,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },

  // ================================================
  // 6. PASSENGER CONFIRMS BOOKING
  // ================================================

  async confirmBooking(req, res) {
    const session = await mongoose.startSession();

    try {
      const passengerId = req.user.id;
      const { requestId } = req.body;

      if (!mongoose.isValidObjectId(requestId)) {
        return res.status(400).json({
          success: false,
          message: "Valid ride request ID is required.",
        });
      }

      let bookingResult;

      await session.withTransaction(async () => {
        const request = await RideRequest.findOne({
          _id: requestId,
          passengerId,
          status: "accepted",
        }).session(session);

        if (!request) {
          throw new Error("Accepted ride request not found.");
        }

        const existingBooking = await Booking.findOne({
          rideRequestId: request._id,
        }).session(session);

        if (existingBooking) {
          throw new Error("Booking already exists.");
        }

        // Atomically reserve seats.
        const ride = await Ride.findOneAndUpdate(
          {
            _id: request.rideId,
            driverId: request.driverId,
            status: "scheduled",
            availableSeats: {
              $gte: request.seatsRequested,
            },
          },
          {
            $inc: {
              availableSeats: -request.seatsRequested,
            },
          },
          {
            new: true,
            session,
          },
        );

        if (!ride) {
          throw new Error("No available seats for this ride.");
        }

        const totalAmount = ride.pricePerSeat * request.seatsRequested;

        const [booking] = await Booking.create(
          [
            {
              passengerId,
              driverId: request.driverId,
              rideId: ride._id,
              rideRequestId: request._id,
              seatsBooked: request.seatsRequested,
              pricePerSeat: ride.pricePerSeat,
              totalAmount,
              status: "confirmed",
              paymentStatus: "pending",
            },
          ],
          { session },
        );

        bookingResult = booking;
      });

      return res.status(201).json({
        success: true,
        message: "Booking confirmed successfully.",
        data: bookingResult,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    } finally {
      await session.endSession();
    }
  },




};




module.exports = rideController;
