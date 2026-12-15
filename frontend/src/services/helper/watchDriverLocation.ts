
export type DriverCoordinates = [number, number];

const MAX_ACCURACY_METERS = 100;
const MIN_DISTANCE_METERS = 20;
const UPDATE_INTERVAL_MS = 15000;

// Calculate distance between two GPS coordinates.
const getDistanceMeters = (
  first: DriverCoordinates,
  second: DriverCoordinates
): number => {
  const toRadians = (value: number) => (value * Math.PI) / 180;

  const [longitude1, latitude1] = first;
  const [longitude2, latitude2] = second;

  const earthRadius = 6371000;

  const latDifference = toRadians(latitude2 - latitude1);
  const lngDifference = toRadians(longitude2 - longitude1);

  const a =
    Math.sin(latDifference / 2) ** 2 +
    Math.cos(toRadians(latitude1)) *
      Math.cos(toRadians(latitude2)) *
      Math.sin(lngDifference / 2) ** 2;

  return (
    earthRadius *
    2 *
    Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  );
};

export const startDriverLocationTracking = (
  onLocation: (
    coordinates: DriverCoordinates,
    accuracy: number
  ) => Promise<void>,
  onStatus?: (message: string) => void
): (() => void) => {
  if (!window.isSecureContext) {
    throw new Error(
      "Location requires HTTPS. Open Sanchari using a secure HTTPS URL."
    );
  }

  if (!navigator.geolocation) {
    throw new Error("Geolocation is not supported by this browser.");
  }

  let lastCoordinates: DriverCoordinates | null = null;
  let lastSentAt = 0;
  let isSaving = false;
  let reportedPoorAccuracy = false;

  const watchId = navigator.geolocation.watchPosition(
    async (position) => {
      const {
        latitude,
        longitude,
        accuracy,
      } = position.coords;

      console.log("GPS update:", {
        latitude,
        longitude,
        accuracy,
      });

      // Reject invalid coordinates.
      if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        !Number.isFinite(accuracy)
      ) {
        return;
      }

      // Do not save inaccurate locations.
      if (accuracy > MAX_ACCURACY_METERS) {
        if (!reportedPoorAccuracy) {
          onStatus?.(
            `GPS accuracy is ${Math.round(accuracy)} metres. Waiting for a better GPS signal.`
          );

          reportedPoorAccuracy = true;
        }

        return;
      }

      reportedPoorAccuracy = false;

      // GeoJSON order: [longitude, latitude].
      const coordinates: DriverCoordinates = [
        longitude,
        latitude,
      ];

      const now = Date.now();

      const distanceMoved = lastCoordinates
        ? getDistanceMeters(lastCoordinates, coordinates)
        : Infinity;

      const shouldSend =
        !lastCoordinates ||
        distanceMoved >= MIN_DISTANCE_METERS ||
        now - lastSentAt >= UPDATE_INTERVAL_MS;

      if (!shouldSend || isSaving) {
        return;
      }

      isSaving = true;

      try {
        await onLocation(coordinates, accuracy);

        lastCoordinates = coordinates;
        lastSentAt = Date.now();

        onStatus?.("Driver's GPS location updated successfully.");
      } catch (error) {
        console.error("Failed to update driver location:", error);
        onStatus?.("Could not save your GPS location.");
      } finally {
        isSaving = false;
      }
    },

    (error) => {
      let message = "Unable to get your location.";

      if (error.code === error.PERMISSION_DENIED) {
        message = "Please allow location permission in your browser.";
      } else if (error.code === error.POSITION_UNAVAILABLE) {
        message = "GPS location is currently unavailable.";
      } else if (error.code === error.TIMEOUT) {
        message = "GPS request timed out. Trying again...";
      }

      console.error("GPS error:", error.message);
      onStatus?.(message);
    },

    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 30000,
    }
  );

  // Return a function to stop tracking.
  return () => {
    navigator.geolocation.clearWatch(watchId);
  };
};
