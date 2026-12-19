import { Clock3, MapPinned, Navigation, Sparkles } from "lucide-react";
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
        <div className="relative overflow-hidden bg-gradient-to-b from-[#F0FAF6] via-[#F7FBFA] to-[#EDF5F8]">

      {/* Background decoration */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #0F766E 1px, transparent 1px),
            linear-gradient(-45deg, #0F766E 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-300/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 top-[45%] h-96 w-96 rounded-full bg-cyan-300/20 blur-[110px]" />

      <div className="relative z-10">

      {/* Available Rides Header */}
       <section className="mx-auto max-w-7xl px-4 pb-5 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-[0_15px_50px_rgba(15,80,65,0.07)] backdrop-blur-xl sm:p-8">

           <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border-[25px] border-emerald-50/80" />

           <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
             <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5">
                 <Sparkles size={13} className="text-emerald-600" />
                   <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700">
                     Explore your journey
                   </span>
                 </div>

                 <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                   Available{" "}
                   <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                     rides
                   </span>
                 </h2>

                 <p className="mt-2 text-sm text-slate-500 sm:text-base">
                   Find someone travelling your way.
                 </p>
               </div>

               <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 px-5 py-4">
               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                   <Navigation size={21} />
                 </div>
                 <div>
                   <p className="text-xs font-bold text-slate-800">
                     Your next journey
                   </p>
                   <p className="mt-0.5 text-[11px] text-slate-500">
                     Starts with Sanchari
                   </p>
                 </div>
               </div>
             </div>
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
          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white/75 px-5 py-16 text-center shadow-lg shadow-emerald-900/5 backdrop-blur-xl">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-100/60 blur-2xl" />

              <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-[1.6rem] bg-gradient-to-br from-emerald-50 to-teal-100 text-emerald-600 shadow-inner">
                <MapPinned size={36} />
              </div>

              <h3 className="relative mt-5 text-lg font-extrabold text-slate-800">
                No matching rides found
              </h3>
              <p className="relative mt-2 text-sm text-slate-500">
                Try searching for another pickup location or destination.
              </p>
            </div>
        )}
      </section>

      {/* Nearby Drivers */}
     <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        {searchResults.nearbyDrivers.length > 0 ? (
          <>
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="mb-2 flex items-center gap-3">
                    <div className="h-8 w-1 rounded-full bg-gradient-to-b from-teal-400 to-cyan-600" />
                    <h2 className="text-2xl font-black tracking-tight text-slate-900">
                      Nearby drivers
                    </h2>

                    <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-extrabold text-teal-700">
                      {searchResults.nearbyDrivers.length} drivers
                    </span>
                  </div>

                  <p className="ml-4 text-sm text-slate-500">
                    Find available drivers close to your pickup location.
                  </p>
                </div>

                <div className="flex w-fit items-center gap-2 rounded-xl border border-white bg-white/80 px-4 py-3 text-xs font-bold text-slate-700 shadow-sm backdrop-blur-md">
                  <Clock3 size={16} className="text-teal-600" />
                  Nearby first
                </div>
              </div>

            <div className="grid gap-5 md:grid-cols-2">
              {searchResults.nearbyDrivers.map((driver) => (
                <NearbyDriverCard key={driver._id} driver={driver} />
              ))}
            </div>
          </>
        ) : (
          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white/75 px-5 py-16 text-center shadow-lg shadow-emerald-900/5 backdrop-blur-xl">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-100/60 blur-2xl" />

              <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-[1.6rem] bg-gradient-to-br from-emerald-50 to-teal-100 text-emerald-600 shadow-inner">
                <MapPinned size={36} />
              </div>

              <h3 className="relative mt-5 text-lg font-extrabold text-slate-800">
                No nearby drivers found
              </h3>
              <p className="relative mt-2 text-sm text-slate-500">
                Try searching for another pickup location or destination.
              </p>
            </div>
        )}
      </section>
      </div>
      </div>
    </>
  );
};

export default RideResult;
