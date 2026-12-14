import { useEffect } from "react";
import { useParams } from "react-router-dom";

import socket from "../../socket/socket";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  getDriverActiveRideThunk,
  getPassengerRoadRouteThunk,
  setActiveDriverCoordinates,
} from "../../store/slice/driver.slice";

import ActiveRidePassengers from "../../components/driver/activeRide/ActiveRidePassengers";
import ActiveRideActions from "../../components/driver/activeRide/ActiveRideActions";
import ActiveRideMap from "../../components/driver/activeRide/ActiveRideMap";
import { getMapCoordinates } from "../../services/helper/activeRideMap.utils";

const DriverActiveRide = () => {
  const { bookingId } = useParams<{ bookingId: string }>();

  const dispatch = useAppDispatch();

  const {
    activeRide,
    activeRideLoading,
    activeRideError,
  } = useAppSelector((state) => state.driver);

  const passengers = activeRide?.passengers ?? [];

  // FETCH ACTIVE RIDE

  useEffect(() => {
    if (bookingId) {
      dispatch(getDriverActiveRideThunk(bookingId));
    }
  }, [bookingId, dispatch]);

  // FETCH PASSENGER ROAD ROUTES

  useEffect(() => {
    if (!passengers.length) return;

    passengers.forEach((item) => {
      const pickup = getMapCoordinates(
        item.pickupLocation.coordinates,
      );

      const drop = getMapCoordinates(
        item.dropLocation.coordinates,
      );

      dispatch(
        getPassengerRoadRouteThunk({
          bookingId: item.bookingId,
          start: pickup,
          end: drop,
        }),
      );
    });
  }, [passengers, dispatch]);

  // LISTEN FOR DRIVER LIVE LOCATION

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
        dispatch(
          setActiveDriverCoordinates([
            data.latitude,
            data.longitude,
          ]),
        );
      } else if (
        data.location?.coordinates?.length === 2
      ) {
        const [lng, lat] = data.location.coordinates;

        dispatch(
          setActiveDriverCoordinates([lat, lng]),
        );
      }
    };

    socket.on(
      "driverLocationUpdated",
      handleDriverLocation,
    );

    return () => {
      socket.off(
        "driverLocationUpdated",
        handleDriverLocation,
      );
    };
  }, [bookingId, dispatch]);

  // LOADING

  if (activeRideLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading active ride...
      </div>
    );
  }

  // ERROR

  if (activeRideError) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {activeRideError}
      </div>
    );
  }

  // NO ACTIVE RIDE

  if (!activeRide) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Active ride not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <main className="flex-1 min-w-0">
        <div className="p-5 md:p-8">
          <div className="grid grid-cols-1 xl:grid-cols-[340px_1fr] gap-5 mt-8">

            {/* LEFT SIDE */}

            <div className="space-y-5">
              <ActiveRidePassengers />

              {/* <ActiveRideOverview /> */}

              <ActiveRideActions />
            </div>

            {/* RIGHT SIDE */}

            <ActiveRideMap />

          </div>
        </div>
      </main>
    </div>
  );
};

export default DriverActiveRide;