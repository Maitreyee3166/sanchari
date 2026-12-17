import { Fragment, useEffect, useMemo, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  Circle,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import {Car, LocateFixed, MapPin } from "lucide-react";
import { renderToStaticMarkup } from "react-dom/server";
import type { AnyObject, LatLng } from "../../../types/type/map.type";
import type { DisplayDriverMarker, DriverMarkerItem, MatchingDriverMarker, SearchResultsMapProps } from "../../../types/interface/user/map.interface";

// LEAFLET ICONS

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const createMarkerIcon = (
  Icon: React.ElementType,
  background: string,
) =>
  L.divIcon({
    className: "",
    html: `
      <div style="
        width:38px;
        height:38px;
        border-radius:50%;
        background:${background};
        border:3px solid white;
        box-shadow:0 2px 8px rgba(0,0,0,0.3);
        display:flex;
        align-items:center;
        justify-content:center;
      ">
        ${renderToStaticMarkup(
          <Icon size={20} color="white" strokeWidth={2.5} />
        )}
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
  });

const pickupIcon = createMarkerIcon(MapPin,"#2563eb");
const dropIcon = createMarkerIcon(MapPin, "#dc2626");
const passengerIcon = createMarkerIcon(LocateFixed, "#16a34a");
const driverIcon = createMarkerIcon(Car, "#059669");
const matchingDriverIcon = createMarkerIcon(Car, "#7c3aed");

// HELPERS

const asObject = (value: unknown): AnyObject | null => {
  if (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  ) {
    return value as AnyObject;
  }

  return null;
};

const getString = (value: unknown): string | undefined => {
  if (typeof value === "string" && value.trim()) return value;

  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return undefined;
};

const getReferenceId = (value: unknown): string | undefined => {
  if (typeof value === "string") return value;

  const object = asObject(value);

  if (!object) return undefined;

  return getString(object._id) ?? getString(object.id);
};

const toLatLng = (value: any): LatLng | null => {
  if (!value) return null;

  if (Array.isArray(value)) {
    if (value.length < 2) return null;

    const first = Number(value[0]);
    const second = Number(value[1]);

    if (
      !Number.isFinite(first) ||
      !Number.isFinite(second) ||
      first < -180 ||
      first > 180 ||
      second < -90 ||
      second > 90
    ) {
      return null;
    }

    return [second, first];
  }

  if (typeof value !== "object") return null;

  // GeoJSON Point
  if (Array.isArray(value.coordinates)) {
    return toLatLng(value.coordinates);
  }

  // { latitude, longitude }
  if (
    value.latitude !== undefined &&
    value.longitude !== undefined
  ) {
    return toLatLng([value.longitude, value.latitude]);
  }

  // { lat, lng }
  if (
    value.lat !== undefined &&
    value.lng !== undefined
  ) {
    return toLatLng([value.lng, value.lat]);
  }

  // Common nested location structures
  const nested = [
    value.currentLocation,
    value.driverCurrentLocation,
    value.driverLocation,
    value.location,
    value.coordinates,
    value.driverAvailability,
    value.availability,
    value.driver,
    value.user,
  ];

  for (const item of nested) {
    const result = toLatLng(item);

    if (result) return result;
  }

  return null;
};

const findDriverCoordinates = (driver: unknown): LatLng | null => {
  const queue: unknown[] = [driver];
  const visited = new Set<object>();

  while (queue.length > 0) {
    const item = queue.shift();

    // Try direct coordinate conversion first
    const directCoordinates = toLatLng(item);

    if (directCoordinates) return directCoordinates;

    const object = asObject(item);

    if (!object || visited.has(object)) continue;

    visited.add(object);

    const locationKeys = [
      "currentLocation",
      "driverCurrentLocation",
      "driverLocation",
      "location",
      "coordinates",
      "driverAvailability",
      "availability",
      "driver",
      "user",
      "driverDetails",
      "driverInfo",
      "availabilityDetails",
      "locationDetails",
    ];

    for (const key of locationKeys) {
      if (object[key] !== undefined && object[key] !== null) {
        queue.push(object[key]);
      }
    }
  }

  return null;
};

// MAP UPDATER

const MapUpdater = ({ focus }: { focus: LatLng | null }) => {
  const map = useMap();

  useEffect(() => {
    if (!focus) return;

    map.setView(focus, 13, { animate: true });
  }, [map, focus]);

  return null;
};

// ROAD ROUTE

const RoadRoute = ({
  pickup,
  drop,
}: {
  pickup: LatLng | null;
  drop: LatLng | null;
}) => {
  const [routeCoordinates, setRouteCoordinates] = useState<LatLng[]>([]);

  useEffect(() => {
    if (!pickup || !drop) {
      setRouteCoordinates([]);
      return;
    }

    const controller = new AbortController();

    const fetchRoute = async () => {
      try {
        const url =
          `https://router.project-osrm.org/route/v1/driving/` +
          `${pickup[1]},${pickup[0]};${drop[1]},${drop[0]}` +
          `?overview=full&geometries=geojson`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch route.");
        }

        const data = await response.json();

        const coordinates = data.routes?.[0]?.geometry?.coordinates;

        if (!Array.isArray(coordinates)) {
          setRouteCoordinates([]);
          return;
        }

        const converted: LatLng[] = coordinates
          .map(([lng, lat]: [number, number]) => [
            Number(lat),
            Number(lng),
          ] as LatLng)
          .filter(
            ([lat, lng]) =>
              Number.isFinite(lat) &&
              Number.isFinite(lng)
          );

        setRouteCoordinates(converted);
      } catch (error: any) {
        if (error.name !== "AbortError") {
          console.error("OSRM route error:", error);
          setRouteCoordinates([]);
        }
      }
    };

    void fetchRoute();

    return () => controller.abort();
  }, [pickup, drop]);

  if (!routeCoordinates.length) return null;

  return (
    <Polyline
      positions={routeCoordinates}
      pathOptions={{
        color: "#059669",
        weight: 5,
        opacity: 0.8,
      }}
    />
  );
};


// SEPARATE OVERLAPPING NEARBY DRIVERS

const NearbyDriverMarkers = ({
  drivers,
}: {
  drivers: DriverMarkerItem[];
}) => {
  const map = useMap();
  const [zoom, setZoom] = useState(map.getZoom());

  useEffect(() => {
    const updateZoom = () => setZoom(map.getZoom());

    map.on("zoomend", updateZoom);

    return () => {
      map.off("zoomend", updateZoom);
    };
  }, [map]);

  const separatedDrivers = useMemo((): DisplayDriverMarker[] => {
    if (!drivers.length) return [];

    const projected = drivers.map((driver) =>
      map.project(
        L.latLng(driver.coordinates[0], driver.coordinates[1]),
        zoom
      )
    );

    const parent = drivers.map((_, index) => index);

    const find = (value: number): number => {
      if (parent[value] !== value) {
        parent[value] = find(parent[value]);
      }

      return parent[value];
    };

    const union = (a: number, b: number) => {
      const rootA = find(a);
      const rootB = find(b);

      if (rootA !== rootB) parent[rootB] = rootA;
    };

    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        if (projected[i].distanceTo(projected[j]) < 46) {
          union(i, j);
        }
      }
    }

    const groups = new Map<number, number[]>();

    drivers.forEach((_, index) => {
      const root = find(index);
      const group = groups.get(root) ?? [];

      group.push(index);
      groups.set(root, group);
    });

    const result: DisplayDriverMarker[] = [];

    groups.forEach((group) => {
      if (group.length === 1) {
        const index = group[0];

        result.push({
          ...drivers[index],
          displayCoordinates: drivers[index].coordinates,
          isSeparated: false,
        });

        return;
      }

      const centerX =
        group.reduce((sum, index) => sum + projected[index].x, 0) /
        group.length;

      const centerY =
        group.reduce((sum, index) => sum + projected[index].y, 0) /
        group.length;

      const center = L.point(centerX, centerY);

      const radius = Math.max(
        34,
        48 / (2 * Math.sin(Math.PI / group.length))
      );

      group.forEach((driverIndex, index) => {
        const angle =
          -Math.PI / 2 + (2 * Math.PI * index) / group.length;

        const point = center.add(
          L.point(
            Math.cos(angle) * radius,
            Math.sin(angle) * radius
          )
        );

        const latLng = map.unproject(point, zoom);

        result.push({
          ...drivers[driverIndex],
          displayCoordinates: [latLng.lat, latLng.lng],
          isSeparated: true,
        });
      });
    });

    return result;
  }, [drivers, map, zoom]);

  return (
    <>
      {separatedDrivers.map((driver) => (
        <Fragment key={driver.id}>
          {driver.isSeparated && (
            <Polyline
              positions={[
                driver.coordinates,
                driver.displayCoordinates,
              ]}
              interactive={false}
              pathOptions={{
                color: "#64748b",
                weight: 1.5,
                opacity: 0.7,
                dashArray: "4 5",
              }}
            />
          )}

          <Marker
            position={driver.displayCoordinates}
            icon={driverIcon}
            riseOnHover
            zIndexOffset={500}
          >
            <Popup>
              <div className="min-w-[180px]">
                <strong>{driver.name}</strong>

                {driver.isVerified && (
                  <span className="ml-1 text-emerald-600">
                    ✓ Verified
                  </span>
                )}

                {driver.image && (
                  <img
                    src={driver.image}
                    alt={driver.name}
                    className="mt-2 h-14 w-14 rounded-full object-cover"
                  />
                )}

                {driver.distanceInKm !== null && (
                  <p className="mt-1 text-xs text-gray-600">
                    Distance: {driver.distanceInKm.toFixed(2)} km
                  </p>
                )}

                {driver.phone && (
                  <p className="mt-1 text-xs text-gray-600">
                    Phone: {driver.phone}
                  </p>
                )}
              </div>
            </Popup>
          </Marker>
        </Fragment>
      ))}
    </>
  );
};

// ==================================================
// MAIN COMPONENT
// ==================================================

const SearchResultsMap = ({
  pickupCoordinates,
  dropCoordinates,
  pickupAddress,
  dropAddress,
  passengerLocation,
  nearbyDrivers = [],
  matchingRides = [],
  height = "500px",
}: SearchResultsMapProps) => {
  // -----------------------------------------------
  // Coordinates
  // -----------------------------------------------

  const pickup = useMemo(
    () => toLatLng(pickupCoordinates),
    [pickupCoordinates]
  );

  const drop = useMemo(
    () => toLatLng(dropCoordinates),
    [dropCoordinates]
  );

  const passenger = useMemo(
    () => toLatLng(passengerLocation),
    [passengerLocation]
  );

  // -----------------------------------------------
  // Nearby driver markers
  // -----------------------------------------------

  const driverMarkers = useMemo<DriverMarkerItem[]>(() => {
    return nearbyDrivers.flatMap((driverData, index) => {
      const driverObject =
        asObject(driverData.driver) ??
        asObject(driverData.driverId) ??
        asObject(driverData.user) ??
        asObject(driverData.userId) ??
        driverData;

      const coordinates = findDriverCoordinates(driverData);

      if (!coordinates) {
        console.warn(
          `Nearby driver ${index + 1} has no valid location:`,
          driverData
        );

        return [];
      }

      const rawId =
        getString(driverObject._id) ??
        getString(driverObject.id) ??
        getReferenceId(driverData.driverId) ??
        getReferenceId(driverData.userId) ??
        getString(driverData._id) ??
        getString(driverData.id) ??
        `nearby-driver-${index}`;

      const distanceInKm =
        driverData.distanceKm !== undefined
          ? Number(driverData.distanceKm)
          : driverData.distance !== undefined
            ? Number(driverData.distance) / 1000
            : null;

      return [
        {
          id: `${rawId}-${index}`,
          name:
            getString(driverObject.name) ??
            getString(driverObject.fullName) ??
            getString(driverData.name) ??
            getString(driverData.fullName) ??
            "Nearby Driver",
          phone:
            getString(driverObject.phone) ??
            getString(driverData.phone) ??
            "",
          image:
            getString(driverObject.profileImage) ??
            getString(driverObject.image) ??
            getString(driverData.profileImage) ??
            "",
          isVerified: Boolean(
            driverObject.isVerified ??
            driverData.isVerified ??
            false
          ),
          distanceInKm:
            distanceInKm !== null && Number.isFinite(distanceInKm)
              ? distanceInKm
              : null,
          coordinates,
        },
      ];
    });
  }, [nearbyDrivers]);

  // -----------------------------------------------
  // Matching ride markers
  // -----------------------------------------------

  const matchingDriverMarkers = useMemo<MatchingDriverMarker[]>(() => {
    return matchingRides.flatMap((ride, index) => {
      const coordinates = findDriverCoordinates({
        ...ride,
        driver: ride.driver,
        driverId: ride.driverId,
        user: ride.user,
        userId: ride.userId,
        driverAvailability: ride.driverAvailability,
      });

      if (!coordinates) {
        console.warn(
          `Matching ride ${index + 1} has no driver location:`,
          ride
        );

        return [];
      }

      const driver =
        asObject(ride.driver) ??
        asObject(ride.driverId) ??
        asObject(ride.user) ??
        asObject(ride.userId) ??
        {};

      const id =
        getString(driver._id) ??
        getString(driver.id) ??
        getReferenceId(ride.driverId) ??
        getReferenceId(ride.userId) ??
        getString(ride._id) ??
        `matching-driver-${index}`;

      return [
        {
          id: `${id}-${index}`,
          name:
            getString(driver.name) ??
            getString(driver.fullName) ??
            "Matching Ride Driver",
          coordinates,
        },
      ];
    });
  }, [matchingRides]);

  // -----------------------------------------------
  // Debug logs
  // -----------------------------------------------

  useEffect(() => {
    console.log("========== SEARCH MAP DEBUG ==========");

    console.log("Nearby drivers received:", nearbyDrivers.length);
    console.log("Nearby driver markers:", driverMarkers.length);

    console.table(
      driverMarkers.map((driver) => ({
        name: driver.name,
        latitude: driver.coordinates[0],
        longitude: driver.coordinates[1],
        distance: driver.distanceInKm,
      }))
    );

    console.log("Raw nearby driver data:", nearbyDrivers);

    console.log("Matching rides received:", matchingRides.length);
    console.log("Matching driver markers:", matchingDriverMarkers.length);

    console.log("Pickup:", pickup);
    console.log("Drop:", drop);
    console.log("Passenger:", passenger);
  }, [
    nearbyDrivers,
    driverMarkers,
    matchingRides,
    matchingDriverMarkers,
    pickup,
    drop,
    passenger,
  ]);

  // -----------------------------------------------
  // Map center
  // -----------------------------------------------

  const mapFocus: LatLng =
    passenger ?? pickup ?? [22.5726, 88.3639];

  // -----------------------------------------------
  // Render
  // -----------------------------------------------

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-gray-200 shadow-sm"
      style={{ height }}
    >
      <MapContainer
        center={mapFocus}
        zoom={13}
        scrollWheelZoom
        className="z-0 h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater focus={passenger ?? pickup} />

        {/* Passenger location */}

        {passenger && (
          <>
            <Circle
              center={passenger}
              radius={10000}
              pathOptions={{
                color: "#2563eb",
                fillColor: "#3b82f6",
                fillOpacity: 0.07,
                weight: 2,
                dashArray: "6 6",
              }}
            />

            <Marker
              position={passenger}
              icon={passengerIcon}
              zIndexOffset={1000}
            >
              <Popup>
                <strong>Your Current Location</strong>
                <p>Passenger GPS location</p>
              </Popup>
            </Marker>
          </>
        )}

        {/* Pickup */}

        {pickup && (
          <Marker position={pickup} icon={pickupIcon}>
            <Popup>
              <strong>Pickup Location</strong>
              <p>{pickupAddress ?? "Pickup point"}</p>
            </Popup>
          </Marker>
        )}

        {/* Drop */}

        {drop && (
          <Marker position={drop} icon={dropIcon}>
            <Popup>
              <strong>Drop Location</strong>
              <p>{dropAddress ?? "Drop point"}</p>
            </Popup>
          </Marker>
        )}

        {/* Road route */}

        <RoadRoute pickup={pickup} drop={drop} />

        {/* Nearby drivers */}

        <NearbyDriverMarkers drivers={driverMarkers} />

        {/* Matching ride drivers */}

        {matchingDriverMarkers.map((driver) => (
          <Marker
            key={driver.id}
            position={driver.coordinates}
            icon={matchingDriverIcon}
            riseOnHover
            zIndexOffset={700}
          >
            <Popup>
              <strong>{driver.name}</strong>
              <p>Matching ride driver</p>
              <p className="text-xs text-gray-600">
                Current driver location
              </p>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Legend */}

      <div className="absolute bottom-5 left-5 z-[1000] rounded-xl bg-white/95 p-3 shadow-lg">
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-blue-600" />
            Passenger current location
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-emerald-600" />
            Nearby drivers
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-violet-600" />
            Matching ride drivers
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-green-600" />
            Pickup
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-600" />
            Drop
          </div>
        </div>
      </div>

      {/* Driver counts */}

      <div className="absolute right-4 top-4 z-[1000] rounded-lg bg-white px-3 py-2 text-sm font-semibold shadow-md">
        <div>{driverMarkers.length} Nearby Drivers</div>

        <div className="text-violet-700">
          {matchingDriverMarkers.length} Matching Drivers
        </div>
      </div>
    </div>
  );
};

export default SearchResultsMap;
