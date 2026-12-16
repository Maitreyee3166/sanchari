
// import { Fragment, useEffect, useMemo, useState } from "react";

// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   Polyline,
//   Circle,
//   useMap,
// } from "react-leaflet";

// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// import markerIcon from "leaflet/dist/images/marker-icon.png";
// import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
// import markerShadow from "leaflet/dist/images/marker-shadow.png";

// // --------------------------------------------------
// // TYPES
// // --------------------------------------------------

// type LatLng = [number, number];

// // Backend GeoJSON: [longitude, latitude]
// type Coordinates = [number, number];

// type DriverReference =
//   | string
//   | Record<string, any>;

// interface NearbyDriver {
//   _id?: string;
//   id?: string;

//   driverId?: DriverReference;
//   userId?: DriverReference;

//   name?: string;
//   fullName?: string;
//   profileImage?: string;
//   phone?: string;
//   isVerified?: boolean;

//   currentLocation?: any;
//   driverAvailability?: any;
//   driverCurrentLocation?: any;

//   vehicleDetails?: any;
//   vehicle?: any;

//   distance?: number;
//   distanceKm?: number;

//   driver?: any;
//   user?: any;

//   [key: string]: any;
// }

// interface MatchingRide {
//   _id?: string;
//   id?: string;

//   driverId?: any;
//   driver?: any;

//   driverCurrentLocation?: any;
//   pickupLocation?: any;
//   dropLocation?: any;

//   [key: string]: any;
// }

// interface SearchResultsMapProps {
//   pickupCoordinates?: Coordinates | null;
//   dropCoordinates?: Coordinates | null;

//   pickupAddress?: string;
//   dropAddress?: string;

//   // Passenger GPS: [longitude, latitude]
//   passengerLocation?: Coordinates | null;

//   nearbyDrivers?: NearbyDriver[];
//   matchingRides?: MatchingRide[];

//   height?: string | number;
// }

// interface DriverMarkerItem {
//   id: string;
//   name: string;
//   phone: string;
//   image: string;
//   isVerified: boolean;
//   distanceInKm: number | null;
//   coordinates: LatLng;
//   original: NearbyDriver;
// }

// interface DisplayDriverMarker extends DriverMarkerItem {
//   displayCoordinates: LatLng;
//   isSeparated: boolean;
// }

// // --------------------------------------------------
// // DEFAULT LEAFLET MARKER
// // --------------------------------------------------

// const DefaultIcon = L.icon({
//   iconUrl: markerIcon,
//   iconRetinaUrl: markerIcon2x,
//   shadowUrl: markerShadow,
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
//   popupAnchor: [1, -34],
//   shadowSize: [41, 41],
// });

// L.Marker.prototype.options.icon = DefaultIcon;

// // --------------------------------------------------
// // CUSTOM MARKERS
// // --------------------------------------------------

// const createMarkerIcon = (
//   emoji: string,
//   background: string
// ) =>
//   L.divIcon({
//     className: "",
//     html: `
//       <div style="
//         width: 38px;
//         height: 38px;
//         border-radius: 50%;
//         background: ${background};
//         border: 3px solid white;
//         box-shadow: 0 2px 8px rgba(0,0,0,0.3);
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         font-size: 19px;
//       ">
//         ${emoji}
//       </div>
//     `,
//     iconSize: [38, 38],
//     iconAnchor: [19, 19],
//   });

// const pickupIcon = createMarkerIcon("P", "#16a34a");
// const dropIcon = createMarkerIcon("D", "#dc2626");
// const passengerIcon = createMarkerIcon("📍", "#2563eb");
// const driverIcon = createMarkerIcon("🚗", "#059669");
// const matchingDriverIcon = createMarkerIcon("🚙", "#7c3aed");

// // --------------------------------------------------
// // SAFE OBJECT HELPERS
// // --------------------------------------------------

// const asObject = (
//   value: unknown
// ): Record<string, any> | null => {
//   if (
//     typeof value === "object" &&
//     value !== null &&
//     !Array.isArray(value)
//   ) {
//     return value as Record<string, any>;
//   }

//   return null;
// };

// const getString = (value: unknown): string | undefined => {
//   if (typeof value === "string" && value.trim()) {
//     return value;
//   }

//   if (
//     typeof value === "number" &&
//     Number.isFinite(value)
//   ) {
//     return String(value);
//   }

//   return undefined;
// };

// const getReferenceId = (
//   value: unknown
// ): string | undefined => {
//   if (typeof value === "string") {
//     return value;
//   }

//   const object = asObject(value);

//   if (!object) return undefined;

//   return (
//     getString(object._id) ??
//     getString(object.id)
//   );
// };

// // --------------------------------------------------
// // CONVERT GEOJSON TO LEAFLET LAT LNG
// // --------------------------------------------------

// const toLatLng = (value: any): LatLng | null => {
//   if (!value) return null;

//   let coordinates: any = value;

//   // Direct GeoJSON coordinates.
//   if (Array.isArray(coordinates)) {
//     if (coordinates.length < 2) return null;

//     const longitude = Number(coordinates[0]);
//     const latitude = Number(coordinates[1]);

//     if (
//       !Number.isFinite(longitude) ||
//       !Number.isFinite(latitude) ||
//       longitude < -180 ||
//       longitude > 180 ||
//       latitude < -90 ||
//       latitude > 90
//     ) {
//       return null;
//     }

//     return [latitude, longitude];
//   }

//   if (typeof value !== "object") {
//     return null;
//   }

//   // GeoJSON Point.
//   if (Array.isArray(value.coordinates)) {
//     return toLatLng(value.coordinates);
//   }

//   // Explicit latitude and longitude.
//   if (
//     value.latitude !== undefined &&
//     value.longitude !== undefined
//   ) {
//     return toLatLng([
//       value.longitude,
//       value.latitude,
//     ]);
//   }

//   if (
//     value.lat !== undefined &&
//     value.lng !== undefined
//   ) {
//     return toLatLng([
//       value.lng,
//       value.lat,
//     ]);
//   }

//   // Nested location structures.
//   const nestedLocations = [
//     value.currentLocation,
//     value.driverCurrentLocation,
//     value.driverAvailability?.currentLocation,
//     value.location,
//   ];

//   for (const location of nestedLocations) {
//     const result = toLatLng(location);

//     if (result) return result;
//   }

//   return null;
// };

// // --------------------------------------------------
// // MAP UPDATER
// // --------------------------------------------------

// interface MapUpdaterProps {
//   focus: LatLng | null;
// }

// const MapUpdater = ({ focus }: MapUpdaterProps) => {
//   const map = useMap();

//   useEffect(() => {
//     if (!focus) return;

//     map.setView(focus, 13, {
//       animate: true,
//     });
//   }, [map, focus]);

//   return null;
// };

// // --------------------------------------------------
// // OSRM ROAD ROUTE
// // --------------------------------------------------

// interface RouteProps {
//   pickup: LatLng | null;
//   drop: LatLng | null;
// }

// const RoadRoute = ({ pickup, drop }: RouteProps) => {
//   const [routeCoordinates, setRouteCoordinates] =
//     useState<LatLng[]>([]);

//   useEffect(() => {
//     if (!pickup || !drop) {
//       setRouteCoordinates([]);
//       return;
//     }

//     const controller = new AbortController();

//     const fetchRoute = async () => {
//       try {
//         const url =
//           `https://router.project-osrm.org/route/v1/driving/` +
//           `${pickup[1]},${pickup[0]};${drop[1]},${drop[0]}` +
//           `?overview=full&geometries=geojson`;

//         const response = await fetch(url, {
//           signal: controller.signal,
//         });

//         if (!response.ok) {
//           throw new Error("Unable to fetch route.");
//         }

//         const data = await response.json();

//         const coordinates =
//           data.routes?.[0]?.geometry?.coordinates;

//         if (!Array.isArray(coordinates)) {
//           setRouteCoordinates([]);
//           return;
//         }

//         const converted: LatLng[] = coordinates.map(
//           ([lng, lat]: [number, number]) => [
//             lat,
//             lng,
//           ]
//         );

//         setRouteCoordinates(converted);

//       } catch (error: any) {
//         if (error.name !== "AbortError") {
//           console.error("OSRM route error:", error);
//           setRouteCoordinates([]);
//         }
//       }
//     };

//     void fetchRoute();

//     return () => controller.abort();
//   }, [pickup, drop]);

//   if (!routeCoordinates.length) {
//     return null;
//   }

//   return (
//     <Polyline
//       positions={routeCoordinates}
//       pathOptions={{
//         color: "#059669",
//         weight: 5,
//         opacity: 0.8,
//       }}
//     />
//   );
// };

// // --------------------------------------------------
// // NEARBY DRIVER MARKERS
// // SEPARATE OVERLAPPING MARKERS USING PIXELS
// // --------------------------------------------------

// const NearbyDriverMarkers = ({
//   drivers,
// }: {
//   drivers: DriverMarkerItem[];
// }) => {
//   const map = useMap();

//   const [zoom, setZoom] = useState(map.getZoom());

//   // Update positions when map zoom changes.
//   useEffect(() => {
//     const updateZoom = () => {
//       setZoom(map.getZoom());
//     };

//     map.on("zoomend", updateZoom);

//     return () => {
//       map.off("zoomend", updateZoom);
//     };
//   }, [map]);

//   // Calculate separated marker positions.
//   const separatedDrivers = useMemo((): DisplayDriverMarker[] => {
//     if (!drivers.length) return [];

//     // Project actual GPS locations into screen pixels.
//     const projected = drivers.map((driver) =>
//       map.project(
//         L.latLng(
//           driver.coordinates[0],
//           driver.coordinates[1]
//         ),
//         zoom
//       )
//     );

//     // Union-Find.
//     const parent = drivers.map((_, index) => index);

//     const find = (value: number): number => {
//       if (parent[value] !== value) {
//         parent[value] = find(parent[value]);
//       }

//       return parent[value];
//     };

//     const union = (a: number, b: number) => {
//       const rootA = find(a);
//       const rootB = find(b);

//       if (rootA !== rootB) {
//         parent[rootB] = rootA;
//       }
//     };

//     // Markers closer than this distance are considered overlapping.
//     const OVERLAP_DISTANCE = 46;

//     for (let i = 0; i < projected.length; i++) {
//       for (let j = i + 1; j < projected.length; j++) {
//         const distance = projected[i].distanceTo(
//           projected[j]
//         );

//         if (distance < OVERLAP_DISTANCE) {
//           union(i, j);
//         }
//       }
//     }

//     // Build overlapping driver groups.
//     const groups = new Map<number, number[]>();

//     drivers.forEach((_, index) => {
//       const root = find(index);

//       const group = groups.get(root) ?? [];

//       group.push(index);

//       groups.set(root, group);
//     });

//     const result: DisplayDriverMarker[] = [];

//     groups.forEach((group) => {
//       // A single driver keeps their actual location.
//       if (group.length === 1) {
//         const index = group[0];

//         result.push({
//           ...drivers[index],
//           displayCoordinates: drivers[index].coordinates,
//           isSeparated: false,
//         });

//         return;
//       }

//       // Find the screen centre of overlapping drivers.
//       const centerX =
//         group.reduce(
//           (sum, index) => sum + projected[index].x,
//           0
//         ) / group.length;

//       const centerY =
//         group.reduce(
//           (sum, index) => sum + projected[index].y,
//           0
//         ) / group.length;

//       const centerPoint = L.point(centerX, centerY);

//       // Keep enough space between marker centres.
//       const minMarkerDistance = 48;

//       const radius = Math.max(
//         34,
//         minMarkerDistance /
//           (2 * Math.sin(Math.PI / group.length))
//       );

//       // Spread markers around the centre.
//       group.forEach((driverIndex, index) => {
//         const angle =
//           -Math.PI / 2 +
//           (2 * Math.PI * index) / group.length;

//         const displayPoint = centerPoint.add(
//           L.point(
//             Math.cos(angle) * radius,
//             Math.sin(angle) * radius
//           )
//         );

//         const displayLatLng = map.unproject(
//           displayPoint,
//           zoom
//         );

//         result.push({
//           ...drivers[driverIndex],

//           // Visual-only offset.
//           // Original GPS coordinates remain unchanged.
//           displayCoordinates: [
//             displayLatLng.lat,
//             displayLatLng.lng,
//           ],

//           isSeparated: true,
//         });
//       });
//     });

//     return result;
//   }, [drivers, map, zoom]);

//   return (
//     <>
//       {separatedDrivers.map((driver) => (
//         <Fragment key={driver.id}>
//           {/* Connector to actual GPS location */}
//           {driver.isSeparated && (
//             <Polyline
//               positions={[
//                 driver.coordinates,
//                 driver.displayCoordinates,
//               ]}
//               interactive={false}
//               pathOptions={{
//                 color: "#64748b",
//                 weight: 1.5,
//                 opacity: 0.7,
//                 dashArray: "4 5",
//               }}
//             />
//           )}

//           {/* Individual driver marker */}
//           <Marker
//             position={driver.displayCoordinates}
//             icon={driverIcon}
//             riseOnHover
//           >
//             <Popup>
//               <div className="min-w-[180px]">
//                 <strong>{driver.name}</strong>

//                 {driver.isVerified && (
//                   <span className="ml-1 text-emerald-600">
//                     ✓ Verified
//                   </span>
//                 )}

//                 {driver.image && (
//                   <img
//                     src={driver.image}
//                     alt={driver.name}
//                     className="mt-2 h-14 w-14 rounded-full object-cover"
//                   />
//                 )}

//                 {driver.distanceInKm !== null &&
//                   Number.isFinite(driver.distanceInKm) && (
//                     <p className="mt-1 text-xs text-gray-600">
//                       Distance:{" "}
//                       {driver.distanceInKm.toFixed(2)} km
//                     </p>
//                   )}

//                 {driver.phone && (
//                   <p className="mt-1 text-xs text-gray-600">
//                     Phone: {driver.phone}
//                   </p>
//                 )}
//               </div>
//             </Popup>
//           </Marker>
//         </Fragment>
//       ))}
//     </>
//   );
// };

// // --------------------------------------------------
// // MAIN COMPONENT
// // --------------------------------------------------

// const SearchResultsMap = ({
//   pickupCoordinates,
//   dropCoordinates,
//   pickupAddress,
//   dropAddress,
//   passengerLocation,
//   nearbyDrivers = [],
//   matchingRides = [],
//   height = "500px",
// }: SearchResultsMapProps) => {

//   // -----------------------------------------------
//   // MAIN COORDINATES
//   // -----------------------------------------------

//   const pickup = useMemo(
//     () => toLatLng(pickupCoordinates),
//     [pickupCoordinates]
//   );

//   const drop = useMemo(
//     () => toLatLng(dropCoordinates),
//     [dropCoordinates]
//   );

//   const passenger = useMemo(
//     () => toLatLng(passengerLocation),
//     [passengerLocation]
//   );

//   // -----------------------------------------------
//   // EXTRACT DRIVER INFORMATION
//   // -----------------------------------------------

//   const driverMarkers = useMemo<DriverMarkerItem[]>(() => {
//     return nearbyDrivers
//       .map((driverData, index) => {

//         // Resolve populated driver or user object.
//         const driverObject =
//           asObject(driverData.driver) ??
//           asObject(driverData.driverId) ??
//           asObject(driverData.user) ??
//           asObject(driverData.userId) ??
//           driverData;

//         // Resolve all supported location structures.
//         const locationCandidates = [
//           driverData.currentLocation,
//           driverData.driverAvailability?.currentLocation,
//           driverData.driverCurrentLocation,
//           driverData.location,
//           driverData.coordinates,

//           driverObject.currentLocation,
//           driverObject.driverAvailability?.currentLocation,
//           driverObject.driverCurrentLocation,
//           driverObject.location,
//           driverObject.coordinates,
//         ];

//         const coordinates =
//           locationCandidates
//             .map(toLatLng)
//             .find(
//               (value): value is LatLng => value !== null
//             ) ?? null;

//         if (!coordinates) {
//           console.warn(
//             "Driver has invalid coordinates:",
//             driverData
//           );

//           return null;
//         }

//         // Handle string OR populated-object driverId/userId.
//         const rawId =
//           getString(driverObject._id) ??
//           getString(driverObject.id) ??
//           getReferenceId(driverData.driverId) ??
//           getReferenceId(driverData.userId) ??
//           getString(driverData._id) ??
//           getString(driverData.id) ??
//           `driver-${index}`;

//         // Unique marker key, even if IDs are missing.
//         const id = `${rawId}-${index}`;

//         // Resolve distance.
//         const distanceInKm =
//           driverData.distanceKm !== undefined
//             ? Number(driverData.distanceKm)
//             : driverData.distance !== undefined
//               ? Number(driverData.distance) / 1000
//               : null;

//         return {
//           id,

//           name:
//             getString(driverObject.name) ??
//             getString(driverObject.fullName) ??
//             getString(driverData.name) ??
//             getString(driverData.fullName) ??
//             "Driver",

//           phone:
//             getString(driverObject.phone) ??
//             getString(driverData.phone) ??
//             "",

//           image:
//             getString(driverObject.profileImage) ??
//             getString(driverObject.image) ??
//             getString(driverData.profileImage) ??
//             "",

//           isVerified: Boolean(
//             driverObject.isVerified ??
//             driverData.isVerified ??
//             false
//           ),

//           distanceInKm,

//           coordinates,

//           original: driverData,
//         };
//       })
//       .filter(
//         (
//           driver
//         ): driver is DriverMarkerItem =>
//           driver !== null
//       );
//   }, [nearbyDrivers]);

//   // -----------------------------------------------
//   // MATCHING RIDE DRIVERS
//   // -----------------------------------------------

//   const matchingDriverMarkers = useMemo(() => {
//     return matchingRides
//       .map((ride, index) => {
//         const driver =
//           asObject(ride.driver) ??
//           asObject(ride.driverId) ??
//           {};

//         const locationCandidates = [
//           ride.driverCurrentLocation,
//           driver.currentLocation,
//           driver.driverAvailability?.currentLocation,
//           driver.driverCurrentLocation,
//         ];

//         const coordinates =
//           locationCandidates
//             .map(toLatLng)
//             .find(
//               (value): value is LatLng => value !== null
//             ) ?? null;

//         if (!coordinates) return null;

//         return {
//           id: `${String(ride._id ?? ride.id ?? "matching")}-${index}`,

//           name:
//             getString(driver.name) ??
//             getString(driver.fullName) ??
//             "Matching ride driver",

//           coordinates,
//         };
//       })
//       .filter(
//         (
//           driver
//         ): driver is NonNullable<typeof driver> =>
//           driver !== null
//       );
//   }, [matchingRides]);

//   // -----------------------------------------------
//   // DEBUG LOGS
//   // -----------------------------------------------

//   useEffect(() => {
//     console.log("========== SEARCH RESULTS MAP ==========");

//     console.log(
//       "Nearby drivers received:",
//       nearbyDrivers.length
//     );

//     console.log(
//       "Valid driver markers:",
//       driverMarkers.length
//     );

//     console.log(
//       "Driver details:",
//       driverMarkers.map((driver) => ({
//         id: driver.id,
//         name: driver.name,
//         actualCoordinates: driver.coordinates,
//         distanceInKm: driver.distanceInKm,
//       }))
//     );

//     console.log("Pickup:", pickup);
//     console.log("Drop:", drop);
//     console.log("Passenger:", passenger);

//     console.log(
//       "Matching ride markers:",
//       matchingDriverMarkers.length
//     );
//   }, [
//     nearbyDrivers,
//     driverMarkers,
//     pickup,
//     drop,
//     passenger,
//     matchingDriverMarkers,
//   ]);

//   // -----------------------------------------------
//   // INITIAL MAP CENTRE
//   // -----------------------------------------------

//   const mapFocus =
//     passenger ?? pickup ?? [22.5726, 88.3639];

//   // -----------------------------------------------
//   // RENDER
//   // -----------------------------------------------

//   return (
//     <div
//       className="relative w-full overflow-hidden rounded-2xl border border-gray-200 shadow-sm"
//       style={{ height }}
//     >
//       <MapContainer
//         center={mapFocus}
//         zoom={13}
//         scrollWheelZoom
//         className="z-0 h-full w-full"
//       >
//         {/* OPENSTREETMAP */}
//         <TileLayer
//           attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         {/* CENTRE MAP */}
//         <MapUpdater focus={passenger ?? pickup} />

//         {/* -------------------------------- */}
//         {/* PASSENGER GPS */}
//         {/* -------------------------------- */}

//         {passenger && (
//           <Fragment>
//             <Circle
//               center={passenger}
//               radius={10000}
//               pathOptions={{
//                 color: "#2563eb",
//                 fillColor: "#3b82f6",
//                 fillOpacity: 0.07,
//                 weight: 2,
//                 dashArray: "6 6",
//               }}
//             />

//             <Marker
//               position={passenger}
//               icon={passengerIcon}
//               zIndexOffset={1000}
//             >
//               <Popup>
//                 <strong>Your Current Location</strong>
//                 <p>Passenger GPS location.</p>
//               </Popup>
//             </Marker>
//           </Fragment>
//         )}

//         {/* -------------------------------- */}
//         {/* PICKUP */}
//         {/* -------------------------------- */}

//         {pickup && (
//           <Marker
//             position={pickup}
//             icon={pickupIcon}
//           >
//             <Popup>
//               <strong>Pickup Location</strong>
//               <p>{pickupAddress ?? "Pickup point"}</p>
//             </Popup>
//           </Marker>
//         )}

//         {/* -------------------------------- */}
//         {/* DROP */}
//         {/* -------------------------------- */}

//         {drop && (
//           <Marker
//             position={drop}
//             icon={dropIcon}
//           >
//             <Popup>
//               <strong>Drop Location</strong>
//               <p>{dropAddress ?? "Drop point"}</p>
//             </Popup>
//           </Marker>
//         )}

//         {/* -------------------------------- */}
//         {/* ROAD ROUTE */}
//         {/* -------------------------------- */}

//         <RoadRoute
//           pickup={pickup}
//           drop={drop}
//         />

//         {/* -------------------------------- */}
//         {/* NEARBY DRIVERS */}
//         {/* -------------------------------- */}

//         <NearbyDriverMarkers
//           drivers={driverMarkers}
//         />

//         {/* -------------------------------- */}
//         {/* MATCHING RIDE DRIVERS */}
//         {/* -------------------------------- */}

//         {matchingDriverMarkers.map((driver) => (
//           <Marker
//             key={driver.id}
//             position={driver.coordinates}
//             icon={matchingDriverIcon}
//             riseOnHover
//           >
//             <Popup>
//               <strong>{driver.name}</strong>
//               <p>Matching ride</p>
//             </Popup>
//           </Marker>
//         ))}
//       </MapContainer>

//       {/* -------------------------------- */}
//       {/* MAP LEGEND */}
//       {/* -------------------------------- */}

//       <div className="absolute bottom-5 left-5 z-[1000] rounded-xl bg-white/95 p-3 shadow-lg">
//         <div className="space-y-2 text-xs">

//           <div className="flex items-center gap-2">
//             <span className="h-3 w-3 rounded-full bg-blue-600" />
//             Passenger current location
//           </div>

//           <div className="flex items-center gap-2">
//             <span className="h-3 w-3 rounded-full bg-emerald-600" />
//             Nearby drivers
//           </div>

//           <div className="flex items-center gap-2">
//             <span className="h-3 w-3 rounded-full bg-violet-600" />
//             Matching ride drivers
//           </div>

//           <div className="flex items-center gap-2">
//             <span className="h-3 w-3 rounded-full bg-green-600" />
//             Pickup
//           </div>

//           <div className="flex items-center gap-2">
//             <span className="h-3 w-3 rounded-full bg-red-600" />
//             Drop
//           </div>

//           <div className="border-t border-gray-200 pt-2 text-gray-600">
//             Nearby search radius: 10 km
//           </div>
//         </div>
//       </div>

//       {/* -------------------------------- */}
//       {/* DRIVER COUNT */}
//       {/* -------------------------------- */}

//       <div className="absolute right-4 top-4 z-[1000] rounded-lg bg-white px-3 py-2 text-sm font-semibold shadow-md">
//         {driverMarkers.length} Nearby Drivers
//       </div>
//     </div>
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
import {Car, LocateFixed, MapPin } from "lucide-react";
import { renderToStaticMarkup } from "react-dom/server";
import type { AnyObject, LatLng } from "../../../types/type/map.type";
import type { DisplayDriverMarker, DriverMarkerItem, MatchingDriverMarker, SearchResultsMapProps } from "../../../types/interface/user/map.interface";

// ==================================================
// LEAFLET ICONS
// ==================================================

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

// ==================================================
// HELPERS
// ==================================================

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

// ==================================================
// COORDINATE CONVERSION
//
// GeoJSON: [longitude, latitude]
// Leaflet: [latitude, longitude]
// ==================================================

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

// ==================================================
// FIND LOCATION DEEPLY IN DRIVER RESPONSE
// ==================================================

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

// ==================================================
// MAP UPDATER
// ==================================================

const MapUpdater = ({ focus }: { focus: LatLng | null }) => {
  const map = useMap();

  useEffect(() => {
    if (!focus) return;

    map.setView(focus, 13, { animate: true });
  }, [map, focus]);

  return null;
};

// ==================================================
// ROAD ROUTE
// ==================================================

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

// ==================================================
// SEPARATE OVERLAPPING NEARBY DRIVERS
// ==================================================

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
