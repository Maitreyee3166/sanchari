
import { useEffect, useState } from "react";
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

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix Leaflet default marker icons
const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = defaultIcon;

type Coordinates = [number, number];

interface BookingMapProps {
  pickupCoordinates: Coordinates;
  dropCoordinates: Coordinates;
  passengerCoordinates: Coordinates | null;
  driverCoordinates: Coordinates | null;
  pickupAddress: string;
  dropAddress: string;
}

// Adjust map automatically
const MapUpdater = ({
  positions,
}: {
  positions: [number, number][];
}) => {
  const map = useMap();

  useEffect(() => {
    if (positions.length > 1) {
      map.fitBounds(positions, {
        padding: [50, 50],
        maxZoom: 15,
      });
    } else if (positions.length === 1) {
      map.setView(positions[0], 14);
    }
  }, [positions, map]);

  return null;
};

// Fetch road route using OSRM
const getRoadRoute = async (
  pickup: Coordinates,
  drop: Coordinates
): Promise<Coordinates[]> => {
  const url =
    `https://router.project-osrm.org/route/v1/driving/` +
    `${pickup[0]},${pickup[1]};${drop[0]},${drop[1]}` +
    `?overview=full&geometries=geojson`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to fetch road route");
  }

  const data = await response.json();

  if (data.code !== "Ok" || !data.routes?.length) {
    throw new Error("No route found");
  }

  // OSRM: [longitude, latitude]
  // Leaflet: [latitude, longitude]
  return data.routes[0].geometry.coordinates.map(
    ([lng, lat]: [number, number]) => [lat, lng]
  );
};

const BookingMap = ({
  pickupCoordinates,
  dropCoordinates,
  passengerCoordinates,
  driverCoordinates,
  pickupAddress,
  dropAddress,
}: BookingMapProps) => {
  const [roadRoute, setRoadRoute] = useState<Coordinates[]>([]);
  const [routeLoading, setRouteLoading] = useState(false);

  // Convert coordinates to Leaflet format
  const pickup: Coordinates = [
    pickupCoordinates[1],
    pickupCoordinates[0],
  ];

  const drop: Coordinates = [
    dropCoordinates[1],
    dropCoordinates[0],
  ];

  const passenger: Coordinates | null = passengerCoordinates
    ? [passengerCoordinates[1], passengerCoordinates[0]]
    : null;

  const driver: Coordinates | null = driverCoordinates
    ? [driverCoordinates[1], driverCoordinates[0]]
    : null;

  // Fetch pickup-to-drop road route
  useEffect(() => {
    let cancelled = false;

    const fetchRoute = async () => {
      try {
        setRouteLoading(true);

        const route = await getRoadRoute(
          pickupCoordinates,
          dropCoordinates
        );

        if (!cancelled) {
          setRoadRoute(route);
        }
      } catch (error) {
        console.error("Booking route error:", error);

        if (!cancelled) {
          setRoadRoute([]);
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
  }, [pickupCoordinates, dropCoordinates]);

  const positions = [
    pickup,
    drop,
    passenger,
    driver,
  ].filter(
    (position): position is Coordinates => position !== null
  );

  return (
    <div className="relative h-[450px] w-full overflow-hidden rounded-2xl border border-slate-200">

      <MapContainer
        center={pickup}
        zoom={12}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater positions={positions} />

        {/* Pickup */}
        <Marker position={pickup}>
          <Popup>
            <strong>Pickup Location</strong>
            <br />
            {pickupAddress}
          </Popup>
        </Marker>

        {/* Destination */}
        <Marker position={drop}>
          <Popup>
            <strong>Destination</strong>
            <br />
            {dropAddress}
          </Popup>
        </Marker>

        {/* Passenger current location */}
        {passenger && (
          <Marker position={passenger}>
            <Popup>
              <strong>Passenger Location</strong>
              <br />
              Your current GPS location
            </Popup>
          </Marker>
        )}

        {/* Driver live location */}
        {driver && (
          <Marker position={driver}>
            <Popup>
              <strong>Driver Location</strong>
              <br />
              Live driver position
            </Popup>
          </Marker>
        )}

        {/* Main journey route */}
        {roadRoute.length > 0 && (
          <Polyline
            positions={roadRoute}
            pathOptions={{
              color: "#059669",
              weight: 5,
              opacity: 0.9,
            }}
          />
        )}

        {/* Driver to pickup connection */}
        {driver && (
          <Polyline
            positions={[driver, pickup]}
            pathOptions={{
              color: "#2563eb",
              weight: 3,
              dashArray: "8 8",
            }}
          />
        )}
      </MapContainer>

      {/* Route loading */}
      {routeLoading && (
        <div className="absolute left-3 top-3 z-[1000] rounded-lg bg-white px-3 py-2 text-xs font-medium shadow-md">
          Calculating route...
        </div>
      )}

      {/* Map legend */}
      <div className="absolute bottom-4 left-4 z-[1000] rounded-xl bg-white p-3 shadow-lg space-y-2">

        <p className="flex items-center gap-2 text-xs font-semibold">
          <span className="h-3 w-3 rounded-full bg-blue-500" />
          Passenger
        </p>

        <p className="flex items-center gap-2 text-xs font-semibold">
          <span className="h-3 w-3 rounded-full bg-emerald-500" />
          Driver
        </p>

        <p className="flex items-center gap-2 text-xs font-semibold">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          Destination
        </p>
      </div>
    </div>
  );
};

export default BookingMap;
