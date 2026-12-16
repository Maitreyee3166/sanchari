import type { Coordinates, LatLng } from "../../type/map.type";

export interface NearbyDriver {
  _id?: string;
  id?: string;
  driverId?: any;
  userId?: any;
  driver?: any;
  user?: any;
  name?: string;
  fullName?: string;
  currentLocation?: any;
  driverCurrentLocation?: any;
  driverAvailability?: any;
  availability?: any;
  location?: any;
  coordinates?: any;
  distance?: number;
  distanceKm?: number;
  profileImage?: string;
  phone?: string;
  isVerified?: boolean;
  [key: string]: any;
}

export interface MatchingRide {
  _id?: string;
  id?: string;
  driverId?: any;
  driver?: any;
  userId?: any;
  user?: any;
  driverCurrentLocation?: any;
  driverLocation?: any;
  driverAvailability?: any;
  [key: string]: any;
}

export interface SearchResultsMapProps {
  pickupCoordinates?: Coordinates | null;
  dropCoordinates?: Coordinates | null;
  pickupAddress?: string;
  dropAddress?: string;
  passengerLocation?: Coordinates | null;
  nearbyDrivers?: NearbyDriver[];
  matchingRides?: MatchingRide[];
  height?: string | number;
}

export interface DriverMarkerItem {
  id: string;
  name: string;
  phone: string;
  image: string;
  isVerified: boolean;
  distanceInKm: number | null;
  coordinates: LatLng;
}

export interface DisplayDriverMarker extends DriverMarkerItem {
  displayCoordinates: LatLng;
  isSeparated: boolean;
}

export interface MatchingDriverMarker {
  id: string;
  name: string;
  coordinates: LatLng;
}
