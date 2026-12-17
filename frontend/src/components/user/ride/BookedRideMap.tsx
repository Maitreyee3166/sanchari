
import { useEffect } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import {
  useAppDispatch,
  useAppSelector,
} from "../../../hooks/useRedux";

import {
  fetchRoadRouteThunk,
} from "../../../store/slice/booking.slice";

import {
  getBookingCoordinates,
  getRideRequest,
} from "../../../services/helper/booking";
import { Car, MapPin } from "lucide-react";

type Coordinates = [number, number];

const MapUpdater = ({ position }: { position: Coordinates }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(position, 14);
  }, [position, map]);

  return null;
};

const driverIcon = L.divIcon({
  className: "",
  html: `<div style="background:#047857;border:3px solid white;border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center;color:white;font-size:19px;box-shadow:0 2px 8px #0005">🚗</div>`,
  iconSize: [38, 38],
  iconAnchor: [19, 19],
});

const pickupIcon = L.divIcon({
  className: "",
  html: `<div style="background:#16a34a;border:3px solid white;border-radius:50%;width:22px;height:22px;box-shadow:0 2px 8px #0005"></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const dropIcon = L.divIcon({
  className: "",
  html: `<div style="background:#dc2626;border:3px solid white;border-radius:50%;width:22px;height:22px;box-shadow:0 2px 8px #0005"></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const BookedRideMap = () => {
  const dispatch = useAppDispatch();

  const {
    driverLocation,
    currentBooking,
    routeCoordinates,
    isRouteLoading,
  } = useAppSelector((state) => state.booking);

  const rideRequest = currentBooking
    ? getRideRequest(currentBooking)
    : null;

  const pickupCoordinates = rideRequest
    ? getBookingCoordinates(rideRequest.pickupLocation)
    : null;

  const dropCoordinates = rideRequest
    ? getBookingCoordinates(rideRequest.dropLocation)
    : null;

  const driverCoordinates: Coordinates | null = driverLocation
    ? [driverLocation.latitude, driverLocation.longitude]
    : null;

  const mapCenter =
    driverCoordinates || pickupCoordinates || dropCoordinates;

  // Fetch actual road route
  useEffect(() => {
    if (!pickupCoordinates || !dropCoordinates) return;

    const points: Coordinates[] = driverCoordinates
      ? [
          driverCoordinates,
          pickupCoordinates,
          dropCoordinates,
        ]
      : [
          pickupCoordinates,
          dropCoordinates,
        ];

    // Debounce requests when driver location updates frequently
    const timer = window.setTimeout(() => {
      dispatch(fetchRoadRouteThunk(points));
    }, 500);

    return () => window.clearTimeout(timer);
  }, [
    dispatch,
    currentBooking?._id,
    driverLocation?.latitude,
    driverLocation?.longitude,
    pickupCoordinates?.[0],
    pickupCoordinates?.[1],
    dropCoordinates?.[0],
    dropCoordinates?.[1],
  ]);

  if (!currentBooking) return null;

  return (
    <div className="mb-6 overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex items-center justify-between p-5">
        <h2 className="font-bold text-gray-800">
          Live Driver Location
        </h2>

        <span className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          Live tracking
        </span>
      </div>

      {mapCenter ? (
        <>
          <MapContainer
            center={mapCenter}
            zoom={14}
            scrollWheelZoom
            style={{
              height: "400px",
              width: "100%",
              zIndex: 0,
            }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapUpdater position={mapCenter} />

            {driverCoordinates && (
              <Marker
                position={driverCoordinates}
                icon={driverIcon}
              >
                <Popup>Driver's Current Location</Popup>
              </Marker>
            )}

            {pickupCoordinates && (
              <Marker
                position={pickupCoordinates}
                icon={pickupIcon}
              >
                <Popup>Pickup Location</Popup>
              </Marker>
            )}

            {dropCoordinates && (
              <Marker
                position={dropCoordinates}
                icon={dropIcon}
              >
                <Popup>Drop Location</Popup>
              </Marker>
            )}

            {/* Actual road route */}
            {routeCoordinates.length > 0 && (
              <Polyline
                positions={routeCoordinates}
                pathOptions={{
                  color: "#047857",
                  weight: 5,
                  opacity: 0.85,
                }}
              />
            )}
          </MapContainer>

          {isRouteLoading && (
            <p className="p-3 text-center text-sm text-gray-500">
              Loading road route...
            </p>
          )}

          {!driverLocation && (
            <p className="p-3 text-center text-sm text-gray-500">
              Waiting for the driver's first location update...
            </p>
          )}

          <div className="flex flex-wrap items-center gap-5 p-4 text-sm text-gray-600">
  <span className="flex items-center gap-2">
    <Car size={18} className="text-emerald-600" />
    Driver
  </span>

  <span className="flex items-center gap-2">
    <MapPin size={18} className="text-emerald-600" />
    Pickup
  </span>

  <span className="flex items-center gap-2">
    <MapPin size={18} className="text-red-500" />
    Drop
  </span>
</div>
        </>
      ) : (
        <div className="flex h-64 items-center justify-center text-gray-500">
          Waiting for location coordinates...
        </div>
      )}
    </div>
  );
};

export default BookedRideMap;
