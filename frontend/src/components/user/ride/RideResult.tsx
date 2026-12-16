import { Clock3, MapPinned } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import NearbyDriverCard from "../ride/NearbyDriverCard";
import RideCard from "../ride/RideCard";
import { useEffect, useState } from "react";
import socket from "../../../socket/socket";
import { useNavigate } from "react-router-dom";
import { getUserCurrentBookedRideThunk } from "../../../store/slice/booking.slice";
import { toast } from "sonner";

const RideResult = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Ride search Redux state
  const { searchResults } = useAppSelector((state) => state.ride);

  // Passenger's current GPS location [longitude, latitude]
  const [passengerCoordinates, setPassengerCoordinates] = useState<
    [number, number] | null
  >(null);

  console.log(passengerCoordinates);

  // Listen for ride acceptance
  useEffect(() => {
    const handleRideAccepted = async () => {
      try {
        const result = await dispatch(getUserCurrentBookedRideThunk());

        if (getUserCurrentBookedRideThunk.fulfilled.match(result)) {
          console.log("Booking details fetched successfully");
          navigate("/my-booked-ride");
        } else {
          toast.error("Failed to fetch booking details");
        }
      } catch (error) {
        toast.error("Booking fetch error");
      }
    };

    socket.on("rideRequestAccepted", handleRideAccepted);

    return () => {
      socket.off("rideRequestAccepted", handleRideAccepted);
    };
  }, [dispatch, navigate]);

  // Get passenger's current GPS location
  useEffect(() => {
    if (!navigator.geolocation) {
      console.warn("Geolocation is not supported by this browser.");
      toast.error("Geolocation is not supported by this browser.");
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setPassengerCoordinates([
          position.coords.longitude,
          position.coords.latitude,
        ]);
      },
      (error) => {
        console.error("Passenger location error:", error);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 10000,
      },
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  return (
    <>
      {/* Available Rides Header */}
      <section className="mx-auto max-w-6xl py-4 sm:px-6 lg:py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-black text-slate-900">
              Available rides
            </h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Find someone travelling your way.
          </p>
        </div>
      </section>

      {/* Matching Rides */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {searchResults.matchingRides.length > 0 ? (
          <>
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-black text-slate-900">
                    Nearby rides
                  </h2>

                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    {searchResults.matchingRides.length} rides
                  </span>
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  Find available rides near your pickup location.
                </p>
              </div>

              <button
                type="button"
                className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:bg-slate-50 sm:self-auto"
              >
                <Clock3 size={16} className="text-emerald-600" />
                Nearby first
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {searchResults.matchingRides.map((ride) => (
                <RideCard key={ride._id} ride={ride} />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
            <MapPinned size={40} className="mx-auto text-slate-300" />
            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No matching rides found in your route.
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try searching for another pickup location.
            </p>
          </div>
        )}
      </section>

      {/* Nearby Drivers */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {searchResults.nearbyDrivers.length > 0 ? (
          <>
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-black text-slate-900">
                    Nearby drivers
                  </h2>

                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    {searchResults.nearbyDrivers.length} drivers
                  </span>
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  Find available drivers near your pickup location.
                </p>
              </div>

              <button
                type="button"
                className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:bg-slate-50 sm:self-auto"
              >
                <Clock3 size={16} className="text-emerald-600" />
                Nearby first
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {searchResults.nearbyDrivers.map((driver) => (
                <NearbyDriverCard key={driver._id} driver={driver} />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
            <MapPinned size={40} className="mx-auto text-slate-300" />

            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No nearby drivers
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Try searching for another pickup location.
            </p>
          </div>
        )}
      </section>
    </>
  );
};

export default RideResult;