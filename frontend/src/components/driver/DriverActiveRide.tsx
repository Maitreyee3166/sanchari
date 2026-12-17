import { useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Map,
  Users,
  CircleDot,
  Route,
} from "lucide-react";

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

  const { activeRide, activeRideLoading, activeRideError } =
    useAppSelector((state) => state.driver);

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
      const pickup = getMapCoordinates(item.pickupLocation.coordinates);
      const drop = getMapCoordinates(item.dropLocation.coordinates);

      dispatch(
        getPassengerRoadRouteThunk({
          bookingId: item.bookingId,
          start: pickup,
          end: drop,
        })
      );
    });
  }, [passengers, dispatch]);

  // LISTEN FOR DRIVER LIVE LOCATION
  useEffect(() => {
    if (!bookingId) return;

    const handleDriverLocation = (data: any) => {
      if (String(data.rideId) !== String(bookingId)) return;

      if (
        typeof data.latitude === "number" &&
        typeof data.longitude === "number"
      ) {
        dispatch(
          setActiveDriverCoordinates([data.latitude, data.longitude])
        );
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
  
  return (
    <>
      {activeRideLoading &&
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 h-11 w-11 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-600" />
            <h2 className="font-bold text-slate-800">
              Loading your active ride
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Preparing passenger details and live tracking...
            </p>
          </div>
        </div>
      }

    {activeRideError &&
   
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-5">
        <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <h2 className="text-lg font-bold text-slate-800">
           Active ride not found
          </h2>
           <p className="mt-2 text-sm text-slate-500">
            There is no active ride available at the moment.
          </p>
        </div>
      </div>
    
  }
      <div className="min-h-screen bg-[#f5f8f7]">
        <main className="mx-auto max-w-[1700px] px-4 py-6 sm:px-6 lg:px-8">

          {/* RIDE SUMMARY */}
          <div className="mb-6 mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
                <Users size={21} className="text-emerald-600" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Total Passengers
                </p>
                <p className="text-xl font-bold text-slate-800">
                  {passengers.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                <Route size={21} className="text-blue-600" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Ride Tracking
                </p>
                <p className="text-base font-bold text-slate-800">
                  Live Location Active
                </p>
              </div>
            </div>
          </div>

          {/* MAIN CONTENT */}
          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(400px,0.85fr)_minmax(0,1.5fr)]">

            {/* LEFT SIDE */}
            <div className="flex min-w-0 flex-col gap-5">

              {/* PASSENGERS */}
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <div>
                    <h2 className="text-base font-bold text-slate-800">
                      Ride Passengers
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Passenger information and journey details
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                    {passengers.length} {passengers.length === 1 ? "Passenger" : "Passengers"}
                  </span>
                </div>

                <div className="p-2">
                  <ActiveRidePassengers />
                </div>
              </section>

              {/* CHAT */}
              <ActiveRideActions />
            </div>

            {/* RIGHT SIDE - MAP */}
            <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:sticky xl:top-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                    <Map size={20} className="text-emerald-600" />
                  </div>

                  <div>
                    <h2 className="font-bold text-slate-800">
                      Live Ride Map
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Monitor your location and passenger routes
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-2">
                  <CircleDot size={13} className="text-emerald-600" />
                  <span className="text-xs font-semibold text-emerald-700">
                    Tracking Active
                  </span>
                </div>
              </div>

              <div className="h-[450px] w-full sm:h-[550px] xl:h-[680px]">
                <ActiveRideMap />
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
};

export default DriverActiveRide;
