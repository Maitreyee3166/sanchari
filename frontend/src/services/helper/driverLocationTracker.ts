export type DriverCoordinates = [number, number];

const MAX_ACCURACY_METERS = 250;
const UPDATE_INTERVAL_MS = 15000;
const MAX_FIX_AGE_MS = 60000;

let watchId: number | null = null;
let intervalId: number | null = null;

let latestCoordinates: DriverCoordinates | null = null;
let lastGoodFixAt = 0;
let isUpdating = false;

export const stopDriverLocationTracking = () => {
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }

  if (intervalId !== null) {
    window.clearInterval(intervalId);
    intervalId = null;
  }

  latestCoordinates = null;
  lastGoodFixAt = 0;
  isUpdating = false;
};

export const startDriverLocationTracking = (
  initialCoordinates: DriverCoordinates,
  onLocationUpdate: (
    coordinates: DriverCoordinates
  ) => Promise<void>
) => {
  stopDriverLocationTracking();

  latestCoordinates = initialCoordinates;
  lastGoodFixAt = Date.now();

  watchId = navigator.geolocation.watchPosition(
    (position) => {
      const {
        latitude,
        longitude,
        accuracy,
      } = position.coords;

      console.log("Updated driver GPS:", {
        latitude,
        longitude,
        accuracy,
      });

      if (
        accuracy > MAX_ACCURACY_METERS ||
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude)
      ) {
        console.warn("Ignoring inaccurate GPS location:", accuracy);
        return;
      }

      // GeoJSON order: [longitude, latitude].
      latestCoordinates = [longitude, latitude];
      lastGoodFixAt = Date.now();
    },

    (error) => {
      console.error("GPS tracking error:", error.message);
    },

    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 30000,
    }
  );

  intervalId = window.setInterval(async () => {
    if (
      !latestCoordinates ||
      isUpdating ||
      Date.now() - lastGoodFixAt > MAX_FIX_AGE_MS
    ) {
      return;
    }

    isUpdating = true;

    try {
      await onLocationUpdate([...latestCoordinates]);
    } catch (error) {
      console.error("Failed to update driver location:", error);
    } finally {
      isUpdating = false;
    }
  }, UPDATE_INTERVAL_MS);

  return stopDriverLocationTracking;
};