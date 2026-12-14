import type { DriverMyRide } from "../../types/interface/driver/driver.interface";

export const statusStyles: Record<
  string,
  { bg: string; color: string }
> = {
  upcoming: { bg: "#eff6ff", color: "#2563eb" },
  ongoing: { bg: "#fff7ed", color: "#ea580c" },
  completed: { bg: "#ecfdf5", color: "#059669" },
  cancelled: { bg: "#fef2f2", color: "#dc2626" },
  unknown: { bg: "#f1f5f9", color: "#64748b" },
  rejected: { bg: "#fee2e2", color: "#dc2626" },
};

export const formatDate = (date?: string | null) => {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatTime = (date?: string | null) => {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getPassengerName = (ride: DriverMyRide) =>
  ride.passenger?.name || "Passenger";

export const getDepartureTime = (ride: DriverMyRide) =>
  ride.rideRequestId?.departureTime ||
  ride.rideId?.departureTime ||
  null;

export const getStatusLabel = (status?: string) =>
  status
    ? status.charAt(0).toUpperCase() + status.slice(1)
    : "Unknown";

export const getPickupAddress = (ride: DriverMyRide) =>
  ride.rideRequestId?.pickupLocation?.address ||
  ride.rideId?.pickupLocation?.address ||
  "Pickup not available";

export const getDropAddress = (ride: DriverMyRide) =>
  ride.rideRequestId?.dropLocation?.address ||
  ride.rideId?.dropLocation?.address ||
  "Destination not available";
