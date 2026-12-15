// import { Fragment, useEffect, useMemo, useState } from "react";

// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   Polyline,
//   useMap,
// } from "react-leaflet";

// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// import type {
//   MatchingRide,
//   NearbyDriver,
// } from "../../../types/interface/user/ride.interface";

// // Leaflet uses [latitude, longitude].
// type LatLng = [number, number];

// // Backend GeoJSON uses [longitude, latitude].
// const toLatLng = (
//   coordinates?: [number, number] | null,
// ): LatLng | null => {
//   if (
//     !coordinates ||
//     coordinates.length !== 2 ||
//     !Number.isFinite(coordinates[0]) ||
//     !Number.isFinite(coordinates[1])
//   ) {
//     return null;
//   }

//   return [coordinates[1], coordinates[0]];
// };

// // --------------------------------------------------
// // OSRM ROAD ROUTE
// // --------------------------------------------------

// const getRoadRoute = async (
//   pickup: LatLng,
//   drop: LatLng,
//   signal?: AbortSignal,
// ): Promise<LatLng[]> => {
//   // Leaflet: [lat, lng]
//   // OSRM: lng,lat
//   const url =
//     `https://router.project-osrm.org/route/v1/driving/` +
//     `${pickup[1]},${pickup[0]};${drop[1]},${drop[0]}` +
//     `?overview=full&geometries=geojson`;

//   const response = await fetch(url, { signal });

//   if (!response.ok) {
//     throw new Error("Road route request failed");
//   }

//   const data = await response.json();

//   const coordinates = data.routes?.[0]?.geometry?.coordinates;

//   if (data.code !== "Ok" || !coordinates?.length) {
//     throw new Error("No road route found");
//   }

//   // OSRM returns [lng, lat].
//   // Convert to Leaflet [lat, lng].
//   return coordinates.map(
//     ([lng, lat]: [number, number]) => [lat, lng] as LatLng,
//   );
// };

// // --------------------------------------------------
// // CUSTOM MARKER ICONS
// // --------------------------------------------------

// const createMarkerIcon = (
//   color: string,
//   symbol: string,
//   iconAnchor: [number, number] = [18, 18],
// ) =>
//   L.divIcon({
//     className: "search-map-marker",
//     html: `
//       <div style="
//         width:36px;
//         height:36px;
//         border-radius:50%;
//         background:${color};
//         border:3px solid white;
//         box-shadow:0 2px 8px rgba(0,0,0,.3);
//         display:flex;
//         align-items:center;
//         justify-content:center;
//         color:white;
//         font-size:17px;
//         font-weight:800;
//       ">${symbol}</div>
//     `,
//     iconSize: [36, 36],
//     iconAnchor,
//     popupAnchor: [0, -18],
//   });

// const pickupIcon = createMarkerIcon("#059669", "P");
// const dropIcon = createMarkerIcon("#DC2626", "D");
// const passengerIcon = createMarkerIcon("#2563EB", "●");

// // Shift driver icons visually so they remain recognizable
// // when driver GPS and passenger GPS overlap.
// const matchingDriverIcon = createMarkerIcon(
//   "#7C3AED",
//   "🚗",
//   [0, 18],
// );

// const nearbyDriverIcon = createMarkerIcon(
//   "#0891B2",
//   "🚘",
//   [0, 18],
// );

// const ridePickupIcon = createMarkerIcon("#D97706", "P");
// const rideDropIcon = createMarkerIcon("#EA580C", "D");

// // --------------------------------------------------
// // TYPES
// // --------------------------------------------------

// interface SearchResultsMapProps {
//   pickupCoordinates: [number, number] | null;
//   dropCoordinates: [number, number] | null;
//   pickupAddress: string;
//   dropAddress: string;
//   passengerCoordinates: [number, number] | null;
//   matchingRides: MatchingRide[];
//   nearbyDrivers: NearbyDriver[];
// }

// interface DriverMarker {
//   driverId: string;
//   name: string;
//   image?: string;
//   phone?: string;
//   isVerified: boolean;
//   vehicleType?: string;
//   vehicleModel?: string;
//   vehicleNumber?: string;
//   coordinates: LatLng | null;
//   isMatchingRide: boolean;
//   rideCount: number;
// }

// // --------------------------------------------------
// // FIT MAP BOUNDS
// // --------------------------------------------------

// const FitMapBounds = ({ points }: { points: LatLng[] }) => {
//   const map = useMap();

//   useEffect(() => {
//     if (points.length > 0) {
//       const bounds = L.latLngBounds(points);

//       map.fitBounds(bounds, {
//         padding: [55, 55],
//         maxZoom: 14,
//       });
//     }
//   }, [map, points]);

//   return null;
// };

// // --------------------------------------------------
// // MAIN COMPONENT
// // --------------------------------------------------

// const SearchResultsMap = ({
//   pickupCoordinates,
//   dropCoordinates,
//   pickupAddress,
//   dropAddress,
//   passengerCoordinates,
//   matchingRides,
//   nearbyDrivers,
// }: SearchResultsMapProps) => {
//   // Convert backend coordinates to Leaflet coordinates.
//   const pickup = useMemo(
//     () => toLatLng(pickupCoordinates),
//     [pickupCoordinates?.[0], pickupCoordinates?.[1]],
//   );

//   const drop = useMemo(
//     () => toLatLng(dropCoordinates),
//     [dropCoordinates?.[0], dropCoordinates?.[1]],
//   );

//   const passenger = useMemo(
//     () => toLatLng(passengerCoordinates),
//     [passengerCoordinates?.[0], passengerCoordinates?.[1]],
//   );

//   // --------------------------------------------------
//   // REQUESTED PICKUP-TO-DROP ROAD ROUTE
//   // --------------------------------------------------

//   const [requestedRoute, setRequestedRoute] = useState<LatLng[]>([]);
//   const [routeLoading, setRouteLoading] = useState(false);
//   const [routeError, setRouteError] = useState("");

//   useEffect(() => {
//     if (!pickup || !drop) {
//       setRequestedRoute([]);
//       setRouteLoading(false);
//       setRouteError("");
//       return;
//     }

//     const controller = new AbortController();

//     const fetchRoute = async () => {
//       try {
//         setRouteLoading(true);
//         setRouteError("");
//         setRequestedRoute([]);

//         const route = await getRoadRoute(
//           pickup,
//           drop,
//           controller.signal,
//         );

//         if (!controller.signal.aborted) {
//           setRequestedRoute(route);
//         }
//       } catch (error) {
//         if (!controller.signal.aborted) {
//           console.error("Road route error:", error);
//           setRequestedRoute([]);
//           setRouteError("Road route could not be calculated.");
//         }
//       } finally {
//         if (!controller.signal.aborted) {
//           setRouteLoading(false);
//         }
//       }
//     };

//     void fetchRoute();

//     return () => {
//       controller.abort();
//     };
//   }, [pickup?.[0], pickup?.[1], drop?.[0], drop?.[1]]);

//   // --------------------------------------------------
//   // MERGE MATCHING AND NEARBY DRIVERS
//   // --------------------------------------------------

//   const driverMarkers = useMemo(() => {
//     const drivers = new Map<string, DriverMarker>();

//     // Matching ride drivers.
//     matchingRides.forEach((ride) => {
//       const id = ride.driverId;

//       const location = toLatLng(
//         ride.driverCurrentLocation?.coordinates,
//       );

//       const existing = drivers.get(id);

//       if (existing) {
//         existing.rideCount += 1;

//         if (!existing.coordinates && location) {
//           existing.coordinates = location;
//         }

//         return;
//       }

//       drivers.set(id, {
//         driverId: id,
//         name: ride.driver?.name || "Driver",
//         image: ride.driver?.image,
//         phone: ride.driver?.phone,
//         isVerified: ride.driver?.isVerified ?? false,
//         vehicleType: ride.vehicleType,
//         vehicleModel: ride.vehicleModel,
//         vehicleNumber: ride.vehicleNumber,
//         coordinates: location,
//         isMatchingRide: true,
//         rideCount: 1,
//       });
//     });

//     // Nearby drivers.
//     nearbyDrivers.forEach((driver) => {
//       const id = driver.driverId;

//       const location = toLatLng(
//         driver.currentLocation?.coordinates,
//       );

//       const existing = drivers.get(id);

//       if (existing) {
//         // Don't create a second marker for the same driver.
//         if (!existing.coordinates && location) {
//           existing.coordinates = location;
//         }

//         return;
//       }

//       drivers.set(id, {
//         driverId: id,
//         name: driver.driver?.name || "Driver",
//         image: driver.driver?.image,
//         phone: driver.driver?.phone,
//         isVerified: driver.driver?.isVerified ?? false,
//         vehicleType: driver.driverApplication?.vehicleType,
//         vehicleModel: driver.driverApplication?.vehicleModel,
//         vehicleNumber: driver.driverApplication?.vehicleNumber,
//         coordinates: location,
//         isMatchingRide: false,
//         rideCount: 0,
//       });
//     });

//     return Array.from(drivers.values()).filter(
//       (driver) => driver.coordinates !== null,
//     );
//   }, [matchingRides, nearbyDrivers]);

//   // --------------------------------------------------
//   // MAP BOUNDS POINTS
//   // --------------------------------------------------

//   const mapPoints = useMemo(() => {
//     const points: LatLng[] = [];

//     if (pickup) points.push(pickup);
//     if (drop) points.push(drop);
//     if (passenger) points.push(passenger);

//     // Include every point in the actual OSRM route.
//     points.push(...requestedRoute);

//     // Include matching ride pickup/drop and route points.
//     matchingRides.forEach((ride) => {
//       const ridePickup = toLatLng(
//         ride.pickupLocation?.coordinates,
//       );

//       const rideDrop = toLatLng(
//         ride.dropLocation?.coordinates,
//       );

//       if (ridePickup) points.push(ridePickup);
//       if (rideDrop) points.push(rideDrop);

//       ride.routePath?.coordinates?.forEach((coordinate) => {
//         const point = toLatLng(coordinate);

//         if (point) points.push(point);
//       });
//     });

//     // Include driver locations.
//     driverMarkers.forEach((driver) => {
//       if (driver.coordinates) {
//         points.push(driver.coordinates);
//       }
//     });

//     return points;
//   }, [
//     pickup,
//     drop,
//     passenger,
//     requestedRoute,
//     matchingRides,
//     driverMarkers,
//   ]);

//   // --------------------------------------------------
//   // VALIDATE COORDINATES
//   // --------------------------------------------------

//   if (!pickup || !drop) {
//     return (
//       <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
//         Map cannot be displayed because pickup or drop coordinates
//         are unavailable.
//       </div>
//     );
//   }

//   // --------------------------------------------------
//   // JSX
//   // --------------------------------------------------

//   return (
//     <section className="mx-auto max-w-7xl px-2 pb-2 sm:px-6 lg:px-2">

//       <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//         {/* Route loading indicator */}
//         {routeLoading && (
//           <div className="absolute left-3 top-3 z-[1000] rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-md">
//             Calculating road route...
//           </div>
//         )}

//         <MapContainer
//           center={pickup}
//           zoom={12}
//           scrollWheelZoom
//           className="z-0 h-[480px] w-full"
//         >
//           <TileLayer
//             attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
//             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           />

//           <FitMapBounds points={mapPoints} />

//           {/* -------------------------------------- */}
//           {/* ACTUAL OSRM PICKUP-TO-DROP ROAD ROUTE */}
//           {/* -------------------------------------- */}

//           {requestedRoute.length > 1 && (
//             <>
//               {/* Background route line */}
//               <Polyline
//                 positions={requestedRoute}
//                 pathOptions={{
//                   color: "#A7F3D0",
//                   weight: 9,
//                   opacity: 0.5,
//                   lineCap: "round",
//                   lineJoin: "round",
//                 }}
//               />

//               {/* Main road route */}
//               <Polyline
//                 positions={requestedRoute}
//                 pathOptions={{
//                   color: "#059669",
//                   weight: 5,
//                   opacity: 0.95,
//                   lineCap: "round",
//                   lineJoin: "round",
//                 }}
//               />
//             </>
//           )}

//           {/* -------------------------------------- */}
//           {/* PASSENGER REQUESTED PICKUP */}
//           {/* -------------------------------------- */}

//           <Marker
//             position={pickup}
//             icon={pickupIcon}
//             zIndexOffset={500}
//           >
//             <Popup>
//               <div className="min-w-40">
//                 <strong className="text-emerald-700">
//                   Your pickup
//                 </strong>

//                 <p>{pickupAddress || "Pickup location"}</p>
//               </div>
//             </Popup>
//           </Marker>

//           {/* -------------------------------------- */}
//           {/* PASSENGER REQUESTED DROP */}
//           {/* -------------------------------------- */}

//           <Marker
//             position={drop}
//             icon={dropIcon}
//             zIndexOffset={500}
//           >
//             <Popup>
//               <div className="min-w-40">
//                 <strong className="text-red-700">
//                   Your destination
//                 </strong>

//                 <p>{dropAddress || "Drop location"}</p>
//               </div>
//             </Popup>
//           </Marker>

//           {/* -------------------------------------- */}
//           {/* PASSENGER CURRENT LOCATION */}
//           {/* -------------------------------------- */}

//           {passenger && (
//             <Marker
//               position={passenger}
//               icon={passengerIcon}
//               zIndexOffset={800}
//             >
//               <Popup>
//                 <strong>Your current location</strong>
//               </Popup>
//             </Marker>
//           )}

//           {/* -------------------------------------- */}
//           {/* MATCHING RIDE PICKUP / DROP / ROUTES */}
//           {/* -------------------------------------- */}

//           {matchingRides.map((ride) => {
//             const ridePickup = toLatLng(
//               ride.pickupLocation?.coordinates,
//             );

//             const rideDrop = toLatLng(
//               ride.dropLocation?.coordinates,
//             );

//             const routeCoordinates =
//               ride.routePath?.coordinates
//                 ?.map((coordinate) => toLatLng(coordinate))
//                 .filter(
//                   (point): point is LatLng => point !== null,
//                 ) || [];

//             return (
//               <Fragment key={ride._id}>
//                 {/* Matching ride pickup */}
//                 {ridePickup && (
//                   <Marker
//                     position={ridePickup}
//                     icon={ridePickupIcon}
//                   >
//                     <Popup>
//                       <strong>Matching ride pickup</strong>

//                       <p>{ride.pickupLocation.address}</p>

//                       <p>Driver: {ride.driver?.name}</p>
//                     </Popup>
//                   </Marker>
//                 )}

//                 {/* Matching ride drop */}
//                 {rideDrop && (
//                   <Marker
//                     position={rideDrop}
//                     icon={rideDropIcon}
//                   >
//                     <Popup>
//                       <strong>Matching ride drop</strong>

//                       <p>{ride.dropLocation.address}</p>

//                       <p>Driver: {ride.driver?.name}</p>
//                     </Popup>
//                   </Marker>
//                 )}

//                 {/* Existing matching ride route */}
//                 {routeCoordinates.length > 1 && (
//                   <Polyline
//                     positions={routeCoordinates}
//                     pathOptions={{
//                       color: "#8B5CF6",
//                       weight: 3,
//                       opacity: 0.65,
//                       lineCap: "round",
//                       lineJoin: "round",
//                     }}
//                   />
//                 )}
//               </Fragment>
//             );
//           })}

//           {/* -------------------------------------- */}
//           {/* UNIQUE MATCHING AND NEARBY DRIVERS */}
//           {/* -------------------------------------- */}

//           {driverMarkers.map((driver) => (
//             <Marker
//               key={driver.driverId}
//               position={driver.coordinates!}
//               icon={
//                 driver.isMatchingRide
//                   ? matchingDriverIcon
//                   : nearbyDriverIcon
//               }
//               zIndexOffset={1000}
//             >
//               <Popup>
//                 <div className="min-w-48 space-y-2">
//                   {driver.image && (
//                     <img
//                       src={driver.image}
//                       alt={driver.name}
//                       className="h-14 w-14 rounded-full object-cover"
//                     />
//                   )}

//                   <div>
//                     <strong className="text-base">
//                       {driver.name}
//                     </strong>

//                     {driver.isVerified && (
//                       <span className="ml-2 text-xs font-semibold text-emerald-600">
//                         Verified
//                       </span>
//                     )}
//                   </div>

//                   <p className="text-sm">
//                     {driver.isMatchingRide
//                       ? "Matching ride driver"
//                       : "Nearby available driver"}
//                   </p>

//                   {driver.vehicleType && (
//                     <p className="text-sm">
//                       Vehicle: {driver.vehicleType}
//                     </p>
//                   )}

//                   {driver.vehicleModel && (
//                     <p className="text-sm">
//                       Model: {driver.vehicleModel}
//                     </p>
//                   )}

//                   {driver.vehicleNumber && (
//                     <p className="text-sm">
//                       Number: {driver.vehicleNumber}
//                     </p>
//                   )}

//                   {driver.phone && (
//                     <p className="text-sm">
//                       Phone: {driver.phone}
//                     </p>
//                   )}

//                   {driver.rideCount > 1 && (
//                     <p className="text-xs text-violet-700">
//                       {driver.rideCount} matching rides
//                     </p>
//                   )}
//                 </div>
//               </Popup>
//             </Marker>
//           ))}
//         </MapContainer>
//       </div>

//       {/* Route error message */}
//       {!routeLoading && routeError && (
//         <p className="mt-2 text-sm text-amber-700">
//           {routeError}
//         </p>
//       )}

//       {/* -------------------------------------- */}
//       {/* MAP LEGEND */}
//       {/* -------------------------------------- */}

//       <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 rounded-xl border border-slate-200 bg-white p-4 text-xs font-medium text-slate-600">
//         <span className="flex items-center gap-2">
//           <span className="h-3 w-3 rounded-full bg-emerald-600" />
//           Your pickup
//         </span>

//         <span className="flex items-center gap-2">
//           <span className="h-3 w-3 rounded-full bg-red-600" />
//           Your drop
//         </span>

//         <span className="flex items-center gap-2">
//           <span className="h-3 w-3 rounded-full bg-blue-600" />
//           Your current location
//         </span>

//         <span className="flex items-center gap-2">
//           <span className="h-3 w-3 rounded-full bg-violet-600" />
//           Matching ride driver
//         </span>

//         <span className="flex items-center gap-2">
//           <span className="h-3 w-3 rounded-full bg-cyan-600" />
//           Nearby driver
//         </span>

//         <span className="flex items-center gap-2">
//           <span className="h-3 w-3 rounded-full bg-orange-600" />
//           Ride pickup/drop
//         </span>
//       </div>
//     </section>
//   );
// };

// export default SearchResultsMap;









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

// --------------------------------------------------
// Types
// --------------------------------------------------

type LatLng = [number, number];

// Backend GeoJSON coordinates: [longitude, latitude]
type Coordinates = [number, number];

interface NearbyDriver {
  _id?: string;
  id?: string;
  driverId?: string | Record<string, any>;
  userId?: string | Record<string, any>;

  name?: string;
  fullName?: string;
  profileImage?: string;
  phone?: string;
  isVerified?: boolean;

  currentLocation?: any;
  driverAvailability?: any;
  driverCurrentLocation?: any;

  vehicleDetails?: any;
  vehicle?: any;

  distance?: number;
  distanceKm?: number;

  driver?: any;

  [key: string]: any;
}

interface MatchingRide {
  _id?: string;
  id?: string;
  driverId?: any;
  driver?: any;

  driverCurrentLocation?: any;
  pickupLocation?: any;
  dropLocation?: any;

  [key: string]: any;
}

interface SearchResultsMapProps {
  pickupCoordinates?: Coordinates | null;
  dropCoordinates?: Coordinates | null;

  pickupAddress?: string;
  dropAddress?: string;

  // Must be the passenger's actual current GPS coordinates.
  // Format: [longitude, latitude]
  passengerLocation?: Coordinates | null;

  nearbyDrivers?: NearbyDriver[];
  matchingRides?: MatchingRide[];

  height?: string | number;
}

// --------------------------------------------------
// Default Leaflet marker
// --------------------------------------------------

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

// --------------------------------------------------
// Custom markers
// --------------------------------------------------

const createMarkerIcon = (
  emoji: string,
  background: string,
) =>
  L.divIcon({
    className: "",
    html: `
      <div style="
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: ${background};
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 19px;
      ">
        ${emoji}
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
  });

const pickupIcon = createMarkerIcon("P", "#16a34a");
const dropIcon = createMarkerIcon("D", "#dc2626");
const passengerIcon = createMarkerIcon("📍", "#2563eb");
const driverIcon = createMarkerIcon("🚗", "#059669");

const createDriverGroupIcon = (count: number) =>
  L.divIcon({
    className: "",
    html: `
      <div style="
        width: 42px;
        height: 42px;
        border-radius: 50%;
        background: #059669;
        border: 3px solid white;
        color: white;
        font-weight: 700;
        font-size: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      ">
        🚗 ${count}
      </div>
    `,
    iconSize: [42, 42],
    iconAnchor: [21, 21],
  });

// --------------------------------------------------
// Convert coordinates into Leaflet [lat, lng]
// --------------------------------------------------

const toLatLng = (value: any): LatLng | null => {
  if (!value) return null;

  let coordinates: any = value;

  if (!Array.isArray(coordinates)) {
    if (Array.isArray(value.coordinates)) {
      coordinates = value.coordinates;
    } else if (value.currentLocation) {
      return toLatLng(value.currentLocation);
    } else if (value.driverCurrentLocation) {
      return toLatLng(value.driverCurrentLocation);
    } else if (value.driverAvailability?.currentLocation) {
      return toLatLng(value.driverAvailability.currentLocation);
    } else if (value.location) {
      return toLatLng(value.location);
    } else {
      return null;
    }
  }

  if (
    !Array.isArray(coordinates) ||
    coordinates.length < 2
  ) {
    return null;
  }

  const longitude = Number(coordinates[0]);
  const latitude = Number(coordinates[1]);

  if (
    !Number.isFinite(longitude) ||
    !Number.isFinite(latitude) ||
    longitude < -180 ||
    longitude > 180 ||
    latitude < -90 ||
    latitude > 90
  ) {
    return null;
  }

  // GeoJSON [longitude, latitude] -> Leaflet [latitude, longitude]
  return [latitude, longitude];
};

// --------------------------------------------------
// Map updater
// IMPORTANT: Centre only on passenger GPS.
// Do not fit pickup/drop into the map bounds.
// --------------------------------------------------

interface MapUpdaterProps {
  passenger: LatLng | null;
}

const MapUpdater = ({ passenger }: MapUpdaterProps) => {
  const map = useMap();

  useEffect(() => {
    if (!passenger) return;

    map.setView(passenger, 13, {
      animate: true,
    });
  }, [map, passenger]);

  return null;
};

// --------------------------------------------------
// Route between pickup and drop using OSRM
// --------------------------------------------------

interface RouteProps {
  pickup: LatLng | null;
  drop: LatLng | null;
}

const RoadRoute = ({ pickup, drop }: RouteProps) => {
  const [routeCoordinates, setRouteCoordinates] = useState<
    LatLng[]
  >([]);

  useEffect(() => {
    if (!pickup || !drop) {
      setRouteCoordinates([]);
      return;
    }

    const controller = new AbortController();

    const fetchRoute = async () => {
      try {
        // OSRM expects longitude,latitude.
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

        const coordinates =
          data.routes?.[0]?.geometry?.coordinates;

        if (!Array.isArray(coordinates)) {
          setRouteCoordinates([]);
          return;
        }

        // GeoJSON [lng, lat] -> Leaflet [lat, lng]
        const converted: LatLng[] = coordinates.map(
          ([lng, lat]: [number, number]) => [lat, lng],
        );

        setRouteCoordinates(converted);
      } catch (error: any) {
        if (error.name !== "AbortError") {
          console.error("OSRM route error:", error);
          setRouteCoordinates([]);
        }
      }
    };

    fetchRoute();

    return () => controller.abort();
  }, [pickup, drop]);

  if (routeCoordinates.length === 0) return null;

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

// --------------------------------------------------
// Component
// --------------------------------------------------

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
  // All incoming coordinates are [longitude, latitude].
  const pickup = useMemo(
    () => toLatLng(pickupCoordinates),
    [pickupCoordinates],
  );

  const drop = useMemo(
    () => toLatLng(dropCoordinates),
    [dropCoordinates],
  );

  const passenger = useMemo(
    () => toLatLng(passengerLocation),
    [passengerLocation],
  );

  // --------------------------------------------------
  // Nearby driver markers
  // --------------------------------------------------

  const driverMarkers = useMemo(() => {
    return nearbyDrivers
      .map((driverData, index) => {
        const location =
          driverData.currentLocation ??
          driverData.driverAvailability?.currentLocation ??
          driverData.driverCurrentLocation;

        const coordinates = toLatLng(location);

        if (!coordinates) return null;

        const driver =
          driverData.driver ??
          driverData.driverId ??
          driverData.user ??
          driverData;

        const driverObject =
          typeof driver === "object" && driver !== null
            ? driver
            : driverData;

        const distanceInKm =
          driverData.distanceKm !== undefined
            ? Number(driverData.distanceKm)
            : driverData.distance !== undefined
              ? Number(driverData.distance) / 1000
              : null;

        return {
          id:
            driverData._id ??
            driverData.id ??
            driverObject._id ??
            `driver-${index}`,
          name:
            driverObject.name ??
            driverObject.fullName ??
            driverData.name ??
            driverData.fullName ??
            "Driver",
          phone:
            driverObject.phone ??
            driverData.phone ??
            "",
          image:
            driverObject.profileImage ??
            driverObject.image ??
            driverData.profileImage ??
            "",
          isVerified:
            driverObject.isVerified ??
            driverData.isVerified ??
            false,
          distanceInKm,
          coordinates,
          original: driverData,
        };
      })
      .filter(
        (
          driver,
        ): driver is NonNullable<typeof driver> =>
          driver !== null,
      );
  }, [nearbyDrivers]);

  // --------------------------------------------------
  // Group drivers at identical coordinates
  // --------------------------------------------------

  const groupedDrivers = useMemo(() => {
    const groups = new Map<
      string,
      typeof driverMarkers
    >();

    driverMarkers.forEach((driver) => {
      const key =
        `${driver.coordinates[0].toFixed(5)},` +
        `${driver.coordinates[1].toFixed(5)}`;

      const existing = groups.get(key) ?? [];
      existing.push(driver);

      groups.set(key, existing);
    });

    return Array.from(groups.values());
  }, [driverMarkers]);

  // --------------------------------------------------
  // Matching ride driver markers
  // --------------------------------------------------

  const matchingDriverMarkers = useMemo(() => {
    return matchingRides
      .map((ride, index) => {
        const driver =
          typeof ride.driver === "object" && ride.driver !== null
            ? ride.driver
            : {};

        const location =
          ride.driverCurrentLocation ??
          driver.currentLocation ??
          driver.driverAvailability?.currentLocation;

        const coordinates = toLatLng(location);

        if (!coordinates) return null;

        return {
          id: ride._id ?? ride.id ?? `matching-${index}`,
          name:
            driver.name ??
            driver.fullName ??
            "Matching ride driver",
          coordinates,
        };
      })
      .filter(
        (
          driver,
        ): driver is NonNullable<typeof driver> =>
          driver !== null,
      );
  }, [matchingRides]);

  // --------------------------------------------------
  // Debug logs
  // --------------------------------------------------

  useEffect(() => {
    console.log("========== SEARCH RESULTS MAP ==========");
    console.log("Passenger GPS received:", passengerLocation);
    console.log("Passenger map position:", passenger);
    console.log("Pickup position:", pickup);
    console.log("Drop position:", drop);

    console.log(
      "Nearby drivers received:",
      nearbyDrivers.length,
    );

    console.log(
      "Nearby driver markers:",
      driverMarkers.map((driver) => ({
        name: driver.name,
        coordinates: driver.coordinates,
        distanceInKm: driver.distanceInKm,
      })),
    );

    console.log(
      "Matching ride markers:",
      matchingDriverMarkers.length,
    );

    console.log("========================================");
  }, [
    passengerLocation,
    passenger,
    pickup,
    drop,
    nearbyDrivers,
    driverMarkers,
    matchingDriverMarkers,
  ]);

  // --------------------------------------------------
  // Initial map centre
  // --------------------------------------------------

  const mapCenter: LatLng =
    passenger ?? pickup ?? [22.5726, 88.3639];

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-gray-200 shadow-sm"
      style={{ height }}
    >
      <MapContainer
        center={mapCenter}
        zoom={13}
        scrollWheelZoom
        className="z-0 h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Always centre the map on passenger GPS */}
        <MapUpdater passenger={passenger} />

        {/* Passenger current GPS marker */}
        {passenger && (
          <Fragment>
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
                <div className="text-sm">
                  <strong> Your Current Location</strong>
                  <p className="mt-1">
                    Nearby drivers are searched within 10 km
                    of this location.
                  </p>
                </div>
              </Popup>
            </Marker>
          </Fragment>
        )}

        {/* Pickup marker */}
        {pickup && (
          <Marker position={pickup} icon={pickupIcon}>
            <Popup>
              <strong>Pickup Location</strong>
              <p>{pickupAddress ?? "Pickup point"}</p>
            </Popup>
          </Marker>
        )}

        {/* Drop marker */}
        {drop && (
          <Marker position={drop} icon={dropIcon}>
            <Popup>
              <strong>Drop Location</strong>
              <p>{dropAddress ?? "Drop point"}</p>
            </Popup>
          </Marker>
        )}

        {/* Pickup to drop road route */}
        <RoadRoute pickup={pickup} drop={drop} />

        {/* Nearby driver markers */}
        {groupedDrivers.map((group, index) => {
          const position = group[0].coordinates;

          return (
            <Marker
              key={`driver-group-${index}`}
              position={position}
              icon={
                group.length > 1
                  ? createDriverGroupIcon(group.length)
                  : driverIcon
              }
            >
              <Popup>
                <div className="min-w-[180px]">
                  <strong>
                    {group.length > 1
                      ? `${group.length} Nearby Drivers`
                      : group[0].name}
                  </strong>

                  <div className="mt-2 space-y-2">
                    {group.map((driver) => (
                      <div
                        key={driver.id}
                        className="border-t border-gray-200 pt-2"
                      >
                        <p className="font-medium">
                          {driver.name}
                          {driver.isVerified ? " ✓" : ""}
                        </p>

                        {driver.distanceInKm !== null && (
                          <p className="text-xs text-gray-600">
                            Distance:{" "}
                            {driver.distanceInKm.toFixed(2)} km
                          </p>
                        )}

                        {driver.phone && (
                          <p className="text-xs text-gray-600">
                            {driver.phone}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Matching ride driver markers */}
        {matchingDriverMarkers.map((driver) => (
          <Marker
            key={`matching-${driver.id}`}
            position={driver.coordinates}
            icon={driverIcon}
          >
            <Popup>
              <strong>{driver.name}</strong>
              <p>Matching ride</p>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Map legend */}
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
            <span className="h-3 w-3 rounded-full bg-green-600" />
            Pickup
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-600" />
            Drop
          </div>

          <div className="border-t border-gray-200 pt-2 text-gray-600">
            Nearby search radius: 10 km
          </div>
        </div>
      </div>

      {/* Driver count */}
      <div className="absolute right-4 top-4 z-[1000] rounded-lg bg-white px-3 py-2 text-sm font-semibold shadow-md">
        {driverMarkers.length} Nearby Drivers
      </div>
    </div>
  );
};

export default SearchResultsMap;
