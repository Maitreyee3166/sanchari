import { useEffect, Fragment } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  MapPin,
  User,
  Car,
  CheckCircle,
  Users,
  Check,
  ArrowLeft,
} from "lucide-react";

import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { socket } from "../../socket/socket";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  getDriverActiveRideThunk,
  getPassengerRoadRouteThunk,
  rideCompletedThunk,
  setActiveDriverCoordinates,
} from "../../store/slice/driver.slice";
import { toast } from "sonner";

type Coordinates = [number, number];

// --------------------------------------------------
// MAP ICONS
// --------------------------------------------------

const driverIcon = L.divIcon({
  className: "",
  html: `<div style="background:#047857;width:36px;height:36px;border-radius:50%;border:3px solid white;display:flex;align-items:center;justify-content:center;font-size:20px;">🚗</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

const pickupIcon = L.divIcon({
  className: "",
  html: `<div style="background:#16a34a;color:white;border-radius:50%;width:28px;height:28px;text-align:center;line-height:28px;font-weight:bold;border:2px solid white;">P</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

const dropIcon = L.divIcon({
  className: "",
  html: `<div style="background:#dc2626;color:white;border-radius:50%;width:28px;height:28px;text-align:center;line-height:28px;font-weight:bold;border:2px solid white;">D</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

// --------------------------------------------------
// MAP UPDATER
// --------------------------------------------------

const MapUpdater = ({ position }: { position: Coordinates }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(position, 14);
  }, [position, map]);

  return null;
};

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

const DriverActiveRide = () => {
  const { bookingId } = useParams<{ bookingId: string }>();

  const dispatch = useAppDispatch();

  const {
    isLoading,
    activeRide: ride,
    activeRideLoading,
    activeRideError,
    driverCoordinates,
    roadRoutes,
    rideRequests,
  } = useAppSelector((state) => state.driver);

  const navigate = useNavigate();

  console.log("rideRequests", rideRequests);

  const passengers = ride?.passengers ?? [];

  // --------------------------------------------------
  // FETCH ACTIVE RIDE
  // --------------------------------------------------

  useEffect(() => {
    if (bookingId) {
      dispatch(getDriverActiveRideThunk(bookingId));
    }
  }, [bookingId, dispatch]);

  // --------------------------------------------------
  // FETCH ROAD ROUTES FOR EACH PASSENGER
  // --------------------------------------------------

  useEffect(() => {
    if (!passengers.length) return;

    passengers.forEach((item) => {
      // GeoJSON [longitude, latitude]
      // Leaflet [latitude, longitude]

      const pickup: Coordinates = [
        item.pickupLocation.coordinates[1],
        item.pickupLocation.coordinates[0],
      ];

      const drop: Coordinates = [
        item.dropLocation.coordinates[1],
        item.dropLocation.coordinates[0],
      ];

      dispatch(
        getPassengerRoadRouteThunk({
          bookingId: item.bookingId,
          start: pickup,
          end: drop,
        }),
      );
    });
  }, [passengers, dispatch]);

  // --------------------------------------------------
  // SOCKET.IO LIVE DRIVER LOCATION
  // --------------------------------------------------

  useEffect(() => {
    if (!bookingId) return;

    const handleDriverLocation = (data: any) => {
      if (String(data.bookingId) !== String(bookingId)) {
        return;
      }

      if (
        typeof data.latitude === "number" &&
        typeof data.longitude === "number"
      ) {
        dispatch(setActiveDriverCoordinates([data.latitude, data.longitude]));
      } else if (data.location?.coordinates?.length === 2) {
        const [lng, lat] = data.location.coordinates;

        dispatch(setActiveDriverCoordinates([lat, lng]));
      }
    };

    socket.on("driverLocationUpdated", handleDriverLocation);

    return () => {
      socket.off("driverLocationUpdated", handleDriverLocation);
    };
  }, [bookingId, dispatch]);

  // --------------------------------------------------
  // MAP COORDINATES
  // --------------------------------------------------

  const mapCenter: Coordinates | null =
    driverCoordinates ||
    (passengers.length
      ? [
        passengers[0].pickupLocation.coordinates[1],
        passengers[0].pickupLocation.coordinates[0],
      ]
      : null);

  // --------------------------------------------------
  // LOADING AND ERROR
  // --------------------------------------------------

  if (activeRideLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading active ride...
      </div>
    );
  }

  if (activeRideError) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {activeRideError}
      </div>
    );
  }

  if (!ride) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Active ride not found.
      </div>
    );
  }

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <main className="flex-1 min-w-0">
        <div className="p-5 md:p-8">
          {/* PAGE HEADING */}

          {/* <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
            <span className="bg-emerald-100 text-emerald-800 px-5 py-3 rounded-full font-semibold mt-3">
              ● active
            </span>
          </div> */}

          {/* PASSENGERS + MAP */}

          <div className="grid grid-cols-1 xl:grid-cols-[340px_1fr] gap-5 mt-8">
            {/* LEFT SIDE */}

            <div className="space-y-5">
              {/* PASSENGER CARDS */}

              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <h3 className="font-bold text-xl p-4 border-b bg-blue-950 text-white">
                  Passengers ({passengers.length})
                </h3>

                <div className="p-4 space-y-5">
                  {passengers.map((item) => (
                    <div
                      key={item.bookingId}
                      className="border-b last:border-0 pb-4"
                    >
                      <div className="flex justify-between items-center gap-2">
                        <div className="flex items-center gap-3">
                          <div className="bg-blue-100 text-blue-600 rounded-full p-3">
                            <User size={23} />
                          </div>

                          <p className="font-semibold">{item.passenger.name}</p>
                        </div>

                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-lg">
                          <CheckCircle size={13} className="inline mr-1" />
                          Confirmed
                        </span>
                      </div>

                      <p className="mt-6 text-sm">
                        <MapPin
                          size={17}
                          className="inline text-emerald-600 mr-2"
                        />
                        {item.pickupLocation.address}
                      </p>

                      <p className="mt-10 text-sm">
                        <MapPin
                          size={17}
                          className="inline text-red-500 mr-2"
                        />
                        {item.dropLocation.address}
                      </p>
                      <div className="flex justify-between">
                        <p className="mt-6 text-sm text-gray-500">
                          Seats: {item.seatsBooked}
                        </p>
                        <p className="mt-6 text-sm text-gray-500">
                          Fare: {item.fare}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIDE OVERVIEW */}

              <div className="bg-emerald-50 rounded-xl p-5 border">
                <h3 className="font-bold text-lg mb-4">
                  <Car size={20} className="inline mr-2" />
                  Ride Overview
                </h3>

                <div className="flex justify-between mb-3 text-sm">
                  <span>
                    <Users size={16} className="inline mr-2" />
                    Passengers
                  </span>
                  <strong>{passengers.length}</strong>
                </div>

                <div className="flex justify-between text-sm">
                  <span>
                    <CheckCircle size={16} className="inline mr-2" />
                    Ride Status
                  </span>
                  <strong>active</strong>
                </div>
              </div>

              {/* COMPLETE RIDE */}

              <div className="flex flex-wrap justify-between items-center gap-4 mt-8">
                <button
                  onClick={() => navigate("/driver/ride-requests")}
                  className="px-6 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold shadow-sm hover:bg-slate-100 hover:border-slate-400 transition-all duration-200 flex items-center gap-2"
                >
                  <ArrowLeft size={19} />
                  Back to Requests
                </button>

                <button
                  type="button"
                  disabled={ride.status === "completed" || isLoading}
  className="px-7 py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-200 hover:bg-emerald-700 hover:shadow-lg active:scale-95 transition-all duration-200 disabled:bg-slate-400 disabled:shadow-none disabled:cursor-not-allowed flex items-center gap-2"
  onClick={() => {
                    if (!bookingId) {
                      toast.error("Booking ID is missing");
                      return;
                    }

                    dispatch(rideCompletedThunk(bookingId));
                  }}
                >
                  <CheckCircle size={20} />
  {ride.status === "completed"
    ? "Ride Completed"
    : isLoading
      ? "Completing..."
      : "Complete Ride"}
                </button>
              </div>
            </div>

            {/* RIGHT SIDE - LIVE MAP */}

            <div className="bg-white rounded-xl shadow-sm border p-3">
              <h3 className="font-bold text-lg mb-3">Live Ride Map</h3>

              {mapCenter ? (
                <MapContainer
                  center={mapCenter}
                  zoom={13}
                  scrollWheelZoom
                  style={{
                    height: "620px",
                    width: "100%",
                    borderRadius: "12px",
                    zIndex: 0,
                  }}
                >
                  <TileLayer
                    attribution="&copy; OpenStreetMap contributors"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  <MapUpdater position={mapCenter} />

                  {/* DRIVER LOCATION */}

                  {driverCoordinates && (
                    <Marker position={driverCoordinates} icon={driverIcon}>
                      <Popup>Your Live Location</Popup>
                    </Marker>
                  )}

                  {/* PASSENGER LOCATIONS AND ROAD ROUTES */}

                  {passengers.map((item) => {
                    const pickup: Coordinates = [
                      item.pickupLocation.coordinates[1],
                      item.pickupLocation.coordinates[0],
                    ];

                    const drop: Coordinates = [
                      item.dropLocation.coordinates[1],
                      item.dropLocation.coordinates[0],
                    ];

                    const passengerRoute = roadRoutes[item.bookingId] || [];

                    return (
                      <Fragment key={item.bookingId}>
                        <Marker position={pickup} icon={pickupIcon}>
                          <Popup>{item.passenger.name} - Pickup</Popup>
                        </Marker>

                        <Marker position={drop} icon={dropIcon}>
                          <Popup>{item.passenger.name} - Drop</Popup>
                        </Marker>

                        {passengerRoute.length > 0 && (
                          <Polyline
                            positions={passengerRoute}
                            pathOptions={{
                              color: "#2563eb",
                              weight: 5,
                            }}
                          />
                        )}
                      </Fragment>
                    );
                  })}
                </MapContainer>
              ) : (
                <div className="h-[620px] flex items-center justify-center bg-gray-100 rounded-xl">
                  Waiting for location...
                </div>
              )}

              {/* MAP LEGEND */}

              <div className="flex flex-wrap justify-center gap-5 text-sm p-4">
                <span className="text-emerald-700">● Driver Location</span>
                <span className="text-green-600">● Passenger Pickup</span>
                <span className="text-red-600">● Passenger Drop</span>
                <span className="text-blue-600">━ Road Route</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DriverActiveRide;
