
import { Fragment, useEffect, useMemo, useState } from "react";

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

import { useAppSelector } from "../../../hooks/useRedux";

import type {
  MatchingRide,
  NearbyDriver,
} from "../../../types/interface/user/ride.interface";

// Leaflet uses [latitude, longitude].
type LatLng = [number, number];

// Backend GeoJSON uses [longitude, latitude].
const toLatLng = (
  coordinates?: [number, number] | null,
): LatLng | null => {
  if (
    !coordinates ||
    coordinates.length !== 2 ||
    !Number.isFinite(coordinates[0]) ||
    !Number.isFinite(coordinates[1])
  ) {
    return null;
  }

  return [coordinates[1], coordinates[0]];
};

// Fetch actual road route using OSRM.
const getRoadRoute = async (
  pickup: LatLng,
  drop: LatLng,
): Promise<LatLng[]> => {
  // OSRM expects longitude,latitude.
  const url =
    `https://router.project-osrm.org/route/v1/driving/` +
    `${pickup[1]},${pickup[0]};${drop[1]},${drop[0]}` +
    `?overview=full&geometries=geojson`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to fetch road route");
  }

  const data = await response.json();

  if (data.code !== "Ok" || !data.routes?.length) {
    throw new Error("No road route found");
  }

  // OSRM returns [longitude, latitude].
  // Leaflet requires [latitude, longitude].
  return data.routes[0].geometry.coordinates.map(
    ([lng, lat]: [number, number]) => [lat, lng] as LatLng,
  );
};

// Custom marker icons.
const createMarkerIcon = (
  color: string,
  symbol: string,
  iconAnchor: [number, number] = [18, 18],
) =>
  L.divIcon({
    className: "search-map-marker",
    html: `
      <div style="
        width:36px;
        height:36px;
        border-radius:50%;
        background:${color};
        border:3px solid white;
        box-shadow:0 2px 8px rgba(0,0,0,.3);
        display:flex;
        align-items:center;
        justify-content:center;
        color:white;
        font-size:17px;
        font-weight:800;
      ">${symbol}</div>
    `,
    iconSize: [36, 36],
    iconAnchor,
    popupAnchor: [0, -18],
  });

const pickupIcon = createMarkerIcon("#059669", "P");
const dropIcon = createMarkerIcon("#DC2626", "D");
const passengerIcon = createMarkerIcon("#2563EB", "●");

// Driver markers are visually shifted so they are easier to
// recognize when their coordinates overlap passenger GPS.
const matchingDriverIcon = createMarkerIcon(
  "#7C3AED",
  "🚗",
  [0, 18],
);

const nearbyDriverIcon = createMarkerIcon(
  "#0891B2",
  "🚘",
  [0, 18],
);

const ridePickupIcon = createMarkerIcon("#D97706", "P");
const rideDropIcon = createMarkerIcon("#EA580C", "D");

interface SearchResultsMapProps {
  pickupCoordinates: [number, number] | null;
  dropCoordinates: [number, number] | null;
  pickupAddress: string;
  dropAddress: string;
  passengerCoordinates: [number, number] | null;
  matchingRides: MatchingRide[];
  nearbyDrivers: NearbyDriver[];
}

interface DriverMarker {
  driverId: string;
  name: string;
  image?: string;
  phone?: string;
  isVerified: boolean;
  vehicleType?: string;
  vehicleModel?: string;
  vehicleNumber?: string;
  coordinates: LatLng | null;
  isMatchingRide: boolean;
  rideCount: number;
}

// Automatically adjust map bounds.
const FitMapBounds = ({ points }: { points: LatLng[] }) => {
  const map = useMap();

  useEffect(() => {
    if (points.length > 0) {
      map.fitBounds(L.latLngBounds(points), {
        padding: [55, 55],
        maxZoom: 14,
      });
    }
  }, [map, points]);

  return null;
};

const SearchResultsMap = ({
  pickupCoordinates,
  dropCoordinates,
  pickupAddress,
  dropAddress,
  passengerCoordinates,
  matchingRides,
  nearbyDrivers,
}: SearchResultsMapProps) => {
  const pickup = toLatLng(pickupCoordinates);
  const drop = toLatLng(dropCoordinates);
  const passenger = toLatLng(passengerCoordinates);

  const [requestedRoute, setRequestedRoute] = useState<LatLng[]>([]);
  const [routeLoading, setRouteLoading] = useState(false);

  // Fetch actual road route between passenger pickup and drop.
  useEffect(() => {
    if (!pickup || !drop) {
      setRequestedRoute([]);
      setRouteLoading(false);
      return;
    }

    let cancelled = false;

    const fetchRoute = async () => {
      try {
        setRouteLoading(true);
        setRequestedRoute([]);

        const route = await getRoadRoute(pickup, drop);

        if (!cancelled) {
          setRequestedRoute(route);
        }
      } catch (error) {
        console.error("Route fetching error:", error);

        if (!cancelled) {
          setRequestedRoute([]);
        }
      } finally {
        if (!cancelled) {
          setRouteLoading(false);
        }
      }
    };

    fetchRoute();

    return () => {
      cancelled = true;
    };
  }, [
    pickup?.[0],
    pickup?.[1],
    drop?.[0],
    drop?.[1],
  ]);

  // Merge drivers by ID.
  // Matching ride information takes priority.
  const driverMarkers = useMemo(() => {
    const drivers = new Map<string, DriverMarker>();

    matchingRides.forEach((ride) => {
      const id = ride.driverId;

      const location = toLatLng(
        ride.driverCurrentLocation?.coordinates,
      );

      const existing = drivers.get(id);

      if (existing) {
        existing.rideCount += 1;

        if (!existing.coordinates && location) {
          existing.coordinates = location;
        }

        return;
      }

      drivers.set(id, {
        driverId: id,
        name: ride.driver?.name || "Driver",
        image: ride.driver?.image,
        phone: ride.driver?.phone,
        isVerified: ride.driver?.isVerified ?? false,
        vehicleType: ride.vehicleType,
        vehicleModel: ride.vehicleModel,
        vehicleNumber: ride.vehicleNumber,
        coordinates: location,
        isMatchingRide: true,
        rideCount: 1,
      });
    });

    nearbyDrivers.forEach((driver) => {
      const id = driver.driverId;

      const location = toLatLng(
        driver.currentLocation?.coordinates,
      );

      const existing = drivers.get(id);

      if (existing) {
        // Don't create another marker for the same driver.
        if (!existing.coordinates && location) {
          existing.coordinates = location;
        }

        return;
      }

      drivers.set(id, {
        driverId: id,
        name: driver.driver?.name || "Driver",
        image: driver.driver?.image,
        phone: driver.driver?.phone,
        isVerified: driver.driver?.isVerified ?? false,
        vehicleType: driver.driverApplication?.vehicleType,
        vehicleModel: driver.driverApplication?.vehicleModel,
        vehicleNumber: driver.driverApplication?.vehicleNumber,
        coordinates: location,
        isMatchingRide: false,
        rideCount: 0,
      });
    });

    return Array.from(drivers.values()).filter(
      (driver) => driver.coordinates !== null,
    );
  }, [matchingRides, nearbyDrivers]);

  // Include all map markers and route coordinates in bounds.
  const mapPoints = useMemo(() => {
    const points: LatLng[] = [];

    if (pickup) points.push(pickup);
    if (drop) points.push(drop);
    if (passenger) points.push(passenger);

    requestedRoute.forEach((point) => points.push(point));

    matchingRides.forEach((ride) => {
      const ridePickup = toLatLng(
        ride.pickupLocation?.coordinates,
      );

      const rideDrop = toLatLng(
        ride.dropLocation?.coordinates,
      );

      if (ridePickup) points.push(ridePickup);
      if (rideDrop) points.push(rideDrop);

      ride.routePath?.coordinates?.forEach((coordinate) => {
        const point = toLatLng(coordinate);

        if (point) points.push(point);
      });
    });

    driverMarkers.forEach((driver) => {
      if (driver.coordinates) {
        points.push(driver.coordinates);
      }
    });

    return points;
  }, [
    pickup,
    drop,
    passenger,
    requestedRoute,
    matchingRides,
    driverMarkers,
  ]);

  if (!pickup || !drop) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
        Map cannot be displayed because pickup or drop coordinates
        are unavailable.
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
      <div className="mb-4">
        <h2 className="text-2xl font-black text-slate-900">
          Explore rides on map
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          View matching rides, available drivers and locations
          around your route.
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <MapContainer
          center={pickup}
          zoom={12}
          scrollWheelZoom
          className="z-0 h-[480px] w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <FitMapBounds points={mapPoints} />

          {/* Actual road route between requested pickup and drop */}
          {requestedRoute.length > 1 && (
            <>
              <Polyline
                positions={requestedRoute}
                pathOptions={{
                  color: "#A7F3D0",
                  weight: 9,
                  opacity: 0.5,
                  lineCap: "round",
                  lineJoin: "round",
                }}
              />

              <Polyline
                positions={requestedRoute}
                pathOptions={{
                  color: "#059669",
                  weight: 5,
                  opacity: 0.95,
                  lineCap: "round",
                  lineJoin: "round",
                }}
              />
            </>
          )}

          {/* Passenger's requested pickup */}
          <Marker
            position={pickup}
            icon={pickupIcon}
            zIndexOffset={500}
          >
            <Popup>
              <div className="min-w-40">
                <strong className="text-emerald-700">
                  Your pickup
                </strong>
                <p>{pickupAddress || "Pickup location"}</p>
              </div>
            </Popup>
          </Marker>

          {/* Passenger's requested drop */}
          <Marker
            position={drop}
            icon={dropIcon}
            zIndexOffset={500}
          >
            <Popup>
              <div className="min-w-40">
                <strong className="text-red-700">
                  Your destination
                </strong>
                <p>{dropAddress || "Drop location"}</p>
              </div>
            </Popup>
          </Marker>

          {/* Passenger's current GPS */}
          {passenger && (
            <Marker
              position={passenger}
              icon={passengerIcon}
              zIndexOffset={800}
            >
              <Popup>
                <strong>Your current location</strong>
              </Popup>
            </Marker>
          )}

          {/* Matching ride pickup/drop locations and routes */}
          {matchingRides.map((ride) => {
            const ridePickup = toLatLng(
              ride.pickupLocation?.coordinates,
            );

            const rideDrop = toLatLng(
              ride.dropLocation?.coordinates,
            );

            const routeCoordinates =
              ride.routePath?.coordinates
                ?.map((coordinate) => toLatLng(coordinate))
                .filter(
                  (point): point is LatLng => point !== null,
                ) || [];

            return (
              <Fragment key={ride._id}>
                {ridePickup && (
                  <Marker
                    position={ridePickup}
                    icon={ridePickupIcon}
                  >
                    <Popup>
                      <strong>Matching ride pickup</strong>
                      <p>{ride.pickupLocation.address}</p>
                      <p>Driver: {ride.driver?.name}</p>
                    </Popup>
                  </Marker>
                )}

                {rideDrop && (
                  <Marker
                    position={rideDrop}
                    icon={rideDropIcon}
                  >
                    <Popup>
                      <strong>Matching ride drop</strong>
                      <p>{ride.dropLocation.address}</p>
                      <p>Driver: {ride.driver?.name}</p>
                    </Popup>
                  </Marker>
                )}

                {/* Existing matching ride route */}
                {routeCoordinates.length > 1 && (
                  <Polyline
                    positions={routeCoordinates}
                    pathOptions={{
                      color: "#8B5CF6",
                      weight: 3,
                      opacity: 0.65,
                      lineCap: "round",
                      lineJoin: "round",
                    }}
                  />
                )}
              </Fragment>
            );
          })}

          {/* Unique matching and nearby driver markers */}
          {driverMarkers.map((driver) => (
            <Marker
              key={driver.driverId}
              position={driver.coordinates!}
              icon={
                driver.isMatchingRide
                  ? matchingDriverIcon
                  : nearbyDriverIcon
              }
              zIndexOffset={1000}
            >
              <Popup>
                <div className="min-w-48 space-y-2">
                  {driver.image && (
                    <img
                      src={driver.image}
                      alt={driver.name}
                      className="h-14 w-14 rounded-full object-cover"
                    />
                  )}

                  <div>
                    <strong className="text-base">
                      {driver.name}
                    </strong>

                    {driver.isVerified && (
                      <span className="ml-2 text-xs font-semibold text-emerald-600">
                        Verified
                      </span>
                    )}
                  </div>

                  <p className="text-sm">
                    {driver.isMatchingRide
                      ? "Matching ride driver"
                      : "Nearby available driver"}
                  </p>

                  {driver.vehicleType && (
                    <p className="text-sm">
                      Vehicle: {driver.vehicleType}
                    </p>
                  )}

                  {driver.vehicleModel && (
                    <p className="text-sm">
                      Model: {driver.vehicleModel}
                    </p>
                  )}

                  {driver.vehicleNumber && (
                    <p className="text-sm">
                      Number: {driver.vehicleNumber}
                    </p>
                  )}

                  {driver.phone && (
                    <p className="text-sm">
                      Phone: {driver.phone}
                    </p>
                  )}

                  {driver.rideCount > 1 && (
                    <p className="text-xs text-violet-700">
                      {driver.rideCount} matching rides
                    </p>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Route loading indicator */}
        {routeLoading && (
          <div className="absolute left-3 top-3 z-[1000] rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-md">
            Calculating road route...
          </div>
        )}

        {!routeLoading && requestedRoute.length === 0 && (
          <div className="absolute left-3 top-3 z-[1000] rounded-lg bg-white px-3 py-2 text-xs font-medium text-amber-700 shadow-md">
            Road route unavailable
          </div>
        )}
      </div>

      {/* Map legend */}
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 rounded-xl border border-slate-200 bg-white p-4 text-xs font-medium text-slate-600">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-emerald-600" />
          Your pickup
        </span>

        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-600" />
          Your drop
        </span>

        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-blue-600" />
          Your current location
        </span>

        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-violet-600" />
          Matching ride driver
        </span>

        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-cyan-600" />
          Nearby driver
        </span>

        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-orange-600" />
          Ride pickup/drop
        </span>

        <span className="flex items-center gap-2">
          <span className="h-1 w-5 rounded bg-emerald-600" />
          Requested road route
        </span>
      </div>
    </section>
  );
};

export default SearchResultsMap;
