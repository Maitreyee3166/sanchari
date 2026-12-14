
import { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";

import { useAppSelector } from "../../../hooks/useRedux";

// Automatically adjust map position
const MapUpdater = ({
  pickup,
  drop,
}: {
  pickup: [number, number] | null;
  drop: [number, number] | null;
}) => {
  const map = useMap();

  useEffect(() => {
    if (pickup && drop) {
      map.fitBounds([pickup, drop], {
        padding: [40, 40],
      });
    } else if (pickup) {
      map.setView(pickup, 14);
    } else if (drop) {
      map.setView(drop, 14);
    }
  }, [pickup, drop, map]);

  return null;
};

// Fetch actual road route using OSRM
const getRoadRoute = async (
  pickup: [number, number],
  drop: [number, number]
): Promise<[number, number][]> => {
  // OSRM expects longitude,latitude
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
    throw new Error("No road route found");
  }

  // OSRM returns [longitude, latitude].
  // Leaflet requires [latitude, longitude].
  return data.routes[0].geometry.coordinates.map(
    ([lng, lat]: [number, number]) => [lat, lng]
  );
};

const RideMap = () => {
  const {
    pickupCoordinates,
    dropCoordinates,
    pickupAddress,
    dropAddress,
  } = useAppSelector((state) => state.ride.searchPayload);

  const [roadRoute, setRoadRoute] = useState<
    [number, number][]
  >([]);

  const [routeLoading, setRouteLoading] = useState(false);

  // Convert Redux coordinates into Leaflet coordinates
  const pickup: [number, number] | null = pickupCoordinates
    ? [pickupCoordinates[1], pickupCoordinates[0]]
    : null;

  const drop: [number, number] | null = dropCoordinates
    ? [dropCoordinates[1], dropCoordinates[0]]
    : null;

  // Fetch road route whenever pickup or drop changes
  useEffect(() => {
    if (!pickupCoordinates || !dropCoordinates) {
      setRoadRoute([]);
      setRouteLoading(false);
      return;
    }

    let cancelled = false;

    const fetchRoute = async () => {
      try {
        setRouteLoading(true);
        setRoadRoute([]);

        const route = await getRoadRoute(
          pickupCoordinates,
          dropCoordinates
        );

        if (!cancelled) {
          setRoadRoute(route);
        }
      } catch (error) {
        console.error("Route fetching error:", error);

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

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl">

      <MapContainer
        center={pickup || drop || [22.5726, 88.3639]}
        zoom={12}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        {/* OpenStreetMap */}
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Automatically adjust map */}
        <MapUpdater
          pickup={pickup}
          drop={drop}
        />

        {/* Pickup marker */}
        {pickup && (
          <Marker position={pickup}>
            <Popup>
              <strong>Pickup Location</strong>
              <br />
              {pickupAddress}
            </Popup>
          </Marker>
        )}

        {/* Drop marker */}
        {drop && (
          <Marker position={drop}>
            <Popup>
              <strong>Destination</strong>
              <br />
              {dropAddress}
            </Popup>
          </Marker>
        )}

        {/* Actual road route */}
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
      </MapContainer>

      {/* Route loading indicator */}
      {routeLoading && (
        <div className="absolute left-3 top-3 z-[1000] rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-md">
          Calculating road route...
        </div>
      )}

    </div>
  );
};

export default RideMap;
