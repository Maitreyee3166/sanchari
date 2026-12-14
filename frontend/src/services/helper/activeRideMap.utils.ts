// src/components/driver/activeRide/activeRideMap.utils.ts

import L from "leaflet";

export type Coordinates = [number, number];

export const driverIcon = L.divIcon({
  className: "",
  html: `<div style="background:#047857;width:36px;height:36px;border-radius:50%;border:3px solid white;display:flex;align-items:center;justify-content:center;font-size:20px;">🚗</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

export const pickupIcon = L.divIcon({
  className: "",
  html: `<div style="background:#16a34a;color:white;border-radius:50%;width:28px;height:28px;text-align:center;line-height:28px;font-weight:bold;border:2px solid white;">P</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

export const dropIcon = L.divIcon({
  className: "",
  html: `<div style="background:#dc2626;color:white;border-radius:50%;width:28px;height:28px;text-align:center;line-height:28px;font-weight:bold;border:2px solid white;">D</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

export const getMapCoordinates = (
  coordinates: number[],
): Coordinates => [coordinates[1], coordinates[0]];