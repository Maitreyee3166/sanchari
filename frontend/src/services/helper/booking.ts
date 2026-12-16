export const getRideRequest = (booking: any) => {
  return booking?.rideRequestId &&
    typeof booking.rideRequestId === "object"
    ? booking.rideRequestId
    : {};
};

export const getRide = (booking: any) => {
  return booking?.rideId && typeof booking.rideId === "object"
    ? booking.rideId
    : {};
};

export const getBookingCoordinates = (location: any) => {
  const coordinates = location?.coordinates;

  if (!coordinates || coordinates.length !== 2) {
    return null;
  }

  // GeoJSON [longitude, latitude] -> Leaflet [latitude, longitude]
  return [coordinates[1], coordinates[0]] as [number, number];
};

export const isRideCompleted = (booking: any) => {
  return (
    booking?.bookingStatus === "completed" 
    // ||
    // booking?.rideId?.status === "completed"
  );
};