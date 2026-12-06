import { CalendarDays, MapPin, Search, Users } from "lucide-react";

import rideBg from "../../assets/bgimg.png";

import BecomeDriver from "../../components/auth/BecomeDriver";
import RideResult from "../../components/user/RideResult";
import RideBottom from "../../components/user/RideBottom";
import RideMap from "../../components/user/RideMap";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import {
  setSearchPayload,
  userRideSearchThunk,
} from "../../store/slice/ride.slice";
import type { RideSearchPayload } from "../../types/interface/user/ride.interface";
import { toast } from "sonner";
import { geocodeLocation } from "../../services/helper/geocodeLocation";
import { useEffect } from "react";
import { getUserBookedRideThunk } from "../../store/slice/booking.slice";
import { socket } from "../../socket/socket";
import { useNavigate } from "react-router-dom";


const Ride = () => {
  const dispatch = useAppDispatch();

  const { searchPayload, searchCriteria } = useAppSelector(
    (state) => state.ride,
  );

  const { driverLocation, myBookings } = useAppSelector(
  (state) => state.booking
);

console.log("Booking details:", myBookings);
console.log("Driver live location:", driverLocation);

const navigate = useNavigate();

// useEffect(() => {
//   const handleRideAccepted = async () => {
//     console.log("Driver accepted the ride");

//     const result = await dispatch(getUserBookedRideThunk());

//     if (getUserBookedRideThunk.fulfilled.match(result)) {
//       navigate("/my-booked-ride");
//     }
//   };

//   socket.on("rideRequestAccepted", handleRideAccepted);

//   return () => {
//     socket.off("rideRequestAccepted", handleRideAccepted);
//   };
// }, [dispatch, navigate]);

  const handleSearch = async () => {
    try {
      if (!searchPayload.pickupAddress?.trim()) {
        toast.error("Please enter pickup location.");
        return;
      }

      if (!searchPayload.dropAddress?.trim()) {
        toast.error("Please enter destination.");
        return;
      }

      if (!searchPayload.departureTime) {
        toast.error("Please select departure date and time.");
        return;
      }

      toast.info("Finding your locations...");

      // Get pickup coordinates
      const pickup = await geocodeLocation(searchPayload.pickupAddress);

      // Respect Nominatim's public service rate limit
      await new Promise((resolve) => setTimeout(resolve, 1100));

      // Get destination coordinates
      const drop = await geocodeLocation(searchPayload.dropAddress);

      // Save coordinates in Redux
      dispatch(
        setSearchPayload({
          pickupCoordinates: pickup.coordinates,
          dropCoordinates: drop.coordinates,
        }),
      );

      // Prepare backend payload
      const payload: RideSearchPayload = {
        pickupAddress: pickup.address || searchPayload.pickupAddress,
        dropAddress: drop.address || searchPayload.dropAddress,

        pickupCoordinates: pickup.coordinates,
        dropCoordinates: drop.coordinates,

        departureTime: new Date(searchPayload.departureTime).toISOString(),
        startTime: searchPayload.startTime,
        endTime: searchPayload.endTime,

        vehicleType: searchPayload.vehicleType,
        seatsRequired: searchPayload.seatsRequired,
      };

      // Search rides
      const response = await dispatch(userRideSearchThunk(payload)).unwrap();

      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    } catch (error: any) {
      toast.error(error?.message || "Failed to search rides.");
    }
  };

  const handlePickupBlur = async () => {
    const result = await geocodeLocation(searchPayload.pickupAddress);

    dispatch(
      setSearchPayload({
        pickupAddress: result.address,
        pickupCoordinates: result.coordinates,
      }),
    );
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <section
        className="relative w-full min-h-[560px] bg-cover bg-center"
        style={{
          backgroundImage: `url(${rideBg})`,
        }}
      >
        {/* Very light overall overlay */}
        <div className="absolute inset-0 bg-white/5" />

        {/* Text readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/35 to-transparent" />

        <div className="relative z-10 mx-auto max-w-6xl px-2 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          {/* Header */}
          <div className="mb-10 max-w-3xl">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-200 bg-white/85 px-4 py-2 shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                Find people
              </span>

              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                Save Money
              </span>

              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 sm:text-sm">
                Travel Together
              </span>
            </div>

            <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Book a Ride
              <br />
              <span className="text-emerald-600">Not Just a Seat.</span>
            </h1>

            <p className="mt-7 text-base font-bold leading-7 max-w-9/12 text-slate-600 sm:text-lg">
              Connect with people travelling your way and book a comfortable
              shared ride with Sanchari.
            </p>
          </div>

          {/* Search Box */}

          <div className="w-[75vw] max-w-none mx-auto rounded-3xl border border-slate-200/80 bg-white p-3 shadow-xl shadow-slate-200/50">
            <div className="flex items-stretch gap-3">
              {/* From & To */}
              <div className="flex min-w-0 flex-[2] gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-all duration-200 hover:border-emerald-300 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10">
                  <MapPin size={21} className="shrink-0 text-emerald-600" />
                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="from"
                      className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400"
                    >
                      From
                    </label>
                    <input
                      id="from"
                      value={searchPayload.pickupAddress}
                      onChange={(e) =>
                        dispatch(
                          setSearchPayload({ pickupAddress: e.target.value }),
                        )
                      }
                      placeholder="Enter pickup location"
                      className="w-full border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400 focus:ring-0"
                    />
                  </div>
                </div>

                <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-all duration-200 hover:border-teal-300 focus-within:border-teal-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-teal-500/10">
                  <MapPin size={21} className="shrink-0 text-teal-600" />
                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="to"
                      className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400"
                    >
                      To
                    </label>
                    <input
                      id="to"
                      value={searchPayload.dropAddress}
                      onChange={(e) =>
                        dispatch(
                          setSearchPayload({ dropAddress: e.target.value }),
                        )
                      }
                      placeholder="Enter destination"
                      className="w-full border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400 focus:ring-0"
                    />
                  </div>
                </div>
              </div>

              {/* Date */}
              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-all duration-200 hover:border-emerald-300 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10">
                <CalendarDays size={21} className="shrink-0 text-emerald-600" />
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="date"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400"
                  >
                    Departure
                  </label>
                  <input
                    id="date"
                    type="datetime-local"
                    value={searchPayload.departureTime}
                    onChange={(e) =>
                      dispatch(
                        setSearchPayload({ departureTime: e.target.value }),
                      )
                    }
                    className="w-full min-w-0 border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none focus:ring-0"
                  />
                </div>
              </div>

              {/* Passengers */}
              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-all duration-200 hover:border-emerald-300 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10">
                <Users size={21} className="shrink-0 text-emerald-600" />
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="passengers"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400"
                  >
                    Passengers
                  </label>
                  <select
                    id="passengers"
                    value={searchPayload.seatsRequired}
                    onChange={(e) =>
                      dispatch(
                        setSearchPayload({
                          seatsRequired: Number(e.target.value),
                        }),
                      )
                    }
                    className="w-full border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none focus:ring-0"
                  >
                    <option value="1">1 Passenger</option>
                    <option value="2">2 Passengers</option>
                    <option value="3">3 Passengers</option>
                    <option value="4">4 Passengers</option>
                  </select>
                </div>
              </div>

              {/* Search */}
              <button
                onClick={handleSearch}
                className="flex min-h-[68px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-7 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl active:translate-y-0"
              >
                <Search size={19} />
                Search
              </button>
            </div>
          </div>
        </div>
      </section>
      
      {searchCriteria && (
        <div className="mx-auto my-8 w-full max-w-[1600px] px-6 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_560px]">
            {/* LEFT: RIDE RESULTS */}
            <div className="min-w-0 w-full">
              <RideResult />
            </div>

            {/* RIGHT: ROUTE MAP */}
            <div className="min-w-0 w-full lg:sticky lg:top-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">
                      Your route
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Pickup to destination
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                    <span className="mr-1 inline-block h-2 w-2 rounded-full bg-emerald-500" />
                    Route ready
                  </span>
                </div>

                <div className="h-[420px] w-full">
                  <RideMap />
                </div>

                <div className="space-y-3 border-t border-slate-100 p-4">
                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        Pickup
                      </p>
                      <p className="truncate text-sm font-semibold text-slate-700">
                        {searchPayload.pickupAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        Destination
                      </p>
                      <p className="truncate text-sm font-semibold text-slate-700">
                        {searchPayload.dropAddress}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

       {/* <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
                    <BookingCard />
                  </div> */}

      <BecomeDriver />

      {/* Bottom Info */}
      <RideBottom />
    </main>
  );
};

export default Ride;
