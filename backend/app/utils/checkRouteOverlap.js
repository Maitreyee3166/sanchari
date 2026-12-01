
const turf = require("@turf/turf");

const checkRouteOverlap = (
  existingRouteCoordinates,
  passengerRouteCoordinates,
  passengerPickupCoordinates,
  passengerDropCoordinates
) => {
  try {
    const existingRoute = turf.lineString(existingRouteCoordinates);
    const passengerRoute = turf.lineString(passengerRouteCoordinates);

    const pickup = turf.point(passengerPickupCoordinates);
    const drop = turf.point(passengerDropCoordinates);

    const MAX_DISTANCE_KM = 2;

    const nearestPickup = turf.nearestPointOnLine(
      existingRoute,
      pickup,
      { units: "kilometers" }
    );

    const nearestDrop = turf.nearestPointOnLine(
      existingRoute,
      drop,
      { units: "kilometers" }
    );

    const pickupDistance = nearestPickup.properties.dist;
    const dropDistance = nearestDrop.properties.dist;

    // Both passenger stops must be near the existing route
    if (
      pickupDistance > MAX_DISTANCE_KM ||
      dropDistance > MAX_DISTANCE_KM
    ) {
      return { isMatch: false };
    }

    // Passenger must travel in the same direction
    if (
      nearestDrop.properties.location <=
      nearestPickup.properties.location
    ) {
      return { isMatch: false };
    }

    // Measure how much of Passenger 3's route follows the existing route
    const passengerLength = turf.length(passengerRoute, {
      units: "kilometers",
    });

    let totalPoints = 0;
    let overlappingPoints = 0;

    const interval = 1;

    for (
      let distance = 0;
      distance <= passengerLength;
      distance += interval
    ) {
      const point = turf.along(passengerRoute, distance, {
        units: "kilometers",
      });

      const nearest = turf.nearestPointOnLine(
        existingRoute,
        point,
        { units: "kilometers" }
      );

      totalPoints++;

      if (nearest.properties.dist <= MAX_DISTANCE_KM) {
        overlappingPoints++;
      }
    }

    const overlapPercentage =
      (overlappingPoints / totalPoints) * 100;

    return {
      isMatch: overlapPercentage >= 70,
      overlapPercentage,
      pickupDistance,
      dropDistance,
    };
  } catch (error) {
    console.error("Overlap calculation error:", error.message);
    return { isMatch: false };
  }
};

module.exports = checkRouteOverlap;
