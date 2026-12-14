import { Fragment } from "react";

import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
} from "react-leaflet";

import { useAppSelector } from "../../../hooks/useRedux";

import ActiveRideMapUpdater from "./ActiveRideMapUpdater";

import {
  driverIcon,
  pickupIcon,
  dropIcon,
  getMapCoordinates,
  type Coordinates,
} from "../../../services/helper/activeRideMap.utils";

const ActiveRideMap = () => {
  const {
    activeRide,
    driverCoordinates,
    roadRoutes,
  } = useAppSelector((state) => state.driver);

  const passengers = activeRide?.passengers ?? [];

  const mapCenter: Coordinates | null =
    driverCoordinates ??
    (passengers.length
      ? getMapCoordinates(
          passengers[0].pickupLocation.coordinates,
        )
      : null);

  return (
    <div className="bg-white rounded-xl shadow-sm border p-3">
      <h3 className="font-bold text-lg mb-3">
        Live Ride Map
      </h3>

      {mapCenter ? (
        <MapContainer
          center={mapCenter}
          zoom={13}
          scrollWheelZoom
          style={{
            height: "560px",
            width: "100%",
            borderRadius: "12px",
            zIndex: 0,
          }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <ActiveRideMapUpdater position={mapCenter} />

          {/* DRIVER LOCATION */}

          {driverCoordinates && (
            <Marker
              position={driverCoordinates}
              icon={driverIcon}
            >
              <Popup>Your Live Location</Popup>
            </Marker>
          )}

          {/* PASSENGER LOCATIONS AND ROAD ROUTES */}

          {passengers.map((item) => {
            const pickup = getMapCoordinates(
              item.pickupLocation.coordinates,
            );

            const drop = getMapCoordinates(
              item.dropLocation.coordinates,
            );

            const passengerRoute =
              roadRoutes[item.bookingId] || [];

            return (
              <Fragment key={item.bookingId}>
                <Marker position={pickup} icon={pickupIcon}>
                  <Popup>
                    {item.passenger.name} - Pickup
                  </Popup>
                </Marker>

                <Marker position={drop} icon={dropIcon}>
                  <Popup>
                    {item.passenger.name} - Drop
                  </Popup>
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
        <span className="text-emerald-700">
          ● Driver Location
        </span>

        <span className="text-green-600">
          ● Passenger Pickup
        </span>

        <span className="text-red-600">
          ● Passenger Drop
        </span>

        <span className="text-blue-600">
          ━ Road Route
        </span>
      </div>
    </div>
  );
};

export default ActiveRideMap;