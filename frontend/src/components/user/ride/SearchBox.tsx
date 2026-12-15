// import { CalendarDays, MapPin, Search, Users } from "lucide-react";

// import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

// import type { RideSearchPayload } from "../../../types/interface/user/ride.interface";
// import { toast } from "sonner";
// import { geocodeLocation } from "../../../services/helper/geocodeLocation";

// import {
//   setSearchPayload,
//   userRideSearchThunk,
// } from "../../../store/slice/ride.slice";

// const SearchBox = () => {
//   const dispatch = useAppDispatch();

//   const { searchPayload, searchCriteria } = useAppSelector(
//     (state) => state.ride,
//   );

//   const { driverLocation, myBookings } = useAppSelector(
//     (state) => state.booking,
//   );

//   console.log("Booking details:", myBookings);
//   console.log("Driver live location:", driverLocation);

//   const handleSearch = async () => {
//     try {
//       if (!searchPayload.pickupAddress?.trim()) {
//         toast.error("Please enter pickup location.");
//         return;
//       }

//       if (!searchPayload.dropAddress?.trim()) {
//         toast.error("Please enter destination.");
//         return;
//       }

//       if (!searchPayload.departureTime) {
//         toast.error("Please select departure date and time.");
//         return;
//       }

//       toast.info("Finding your locations...");

//       // Get pickup coordinates
//       const pickup = await geocodeLocation(searchPayload.pickupAddress);

//       // Respect Nominatim's public service rate limit
//       await new Promise((resolve) => setTimeout(resolve, 1100));

//       // Get destination coordinates
//       const drop = await geocodeLocation(searchPayload.dropAddress);

//       // Save coordinates in Redux
//       dispatch(
//         setSearchPayload({
//           pickupCoordinates: pickup.coordinates,
//           dropCoordinates: drop.coordinates,
//         }),
//       );

//       // Prepare backend payload
//       const payload: RideSearchPayload = {
//         pickupAddress: pickup.address || searchPayload.pickupAddress,
//         dropAddress: drop.address || searchPayload.dropAddress,

//         pickupCoordinates: pickup.coordinates,
//         dropCoordinates: drop.coordinates,

//         departureTime: new Date(searchPayload.departureTime).toISOString(),
//         startTime: searchPayload.startTime,
//         endTime: searchPayload.endTime,

//         vehicleType: searchPayload.vehicleType,
//         seatsRequired: searchPayload.seatsRequired,
//       };

//       // Search rides
//       const response = await dispatch(userRideSearchThunk(payload)).unwrap();

//       if (response.success) {
//         toast.success(response.message);
//       } else {
//         toast.error(response.message);
//       }
//     } catch (error: any) {
//       toast.error(error?.message || "Failed to search rides.");
//     }
//   };

//   return (
//     <div className="w-[75vw] max-w-none mx-auto rounded-3xl border border-slate-200/80 bg-white p-3 shadow-xl shadow-slate-200/50">
//       <div className="flex items-stretch gap-3">
//         {/* From & To */}
//         <div className="flex min-w-0 flex-[2] gap-3">
//           <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-all duration-200 hover:border-emerald-300 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10">
//             <MapPin size={21} className="shrink-0 text-emerald-600" />
//             <div className="min-w-0 flex-1">
//               <label
//                 htmlFor="from"
//                 className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400"
//               >
//                 From
//               </label>
//               <input
//                 id="from"
//                 value={searchPayload.pickupAddress}
//                 onChange={(e) =>
//                   dispatch(setSearchPayload({ pickupAddress: e.target.value }))
//                 }
//                 placeholder="Enter pickup location"
//                 className="w-full border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400 focus:ring-0"
//               />
//             </div>
//           </div>

//           <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-all duration-200 hover:border-teal-300 focus-within:border-teal-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-teal-500/10">
//             <MapPin size={21} className="shrink-0 text-teal-600" />
//             <div className="min-w-0 flex-1">
//               <label
//                 htmlFor="to"
//                 className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400"
//               >
//                 To
//               </label>
//               <input
//                 id="to"
//                 value={searchPayload.dropAddress}
//                 onChange={(e) =>
//                   dispatch(setSearchPayload({ dropAddress: e.target.value }))
//                 }
//                 placeholder="Enter destination"
//                 className="w-full border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400 focus:ring-0"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Date */}
//         <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-all duration-200 hover:border-emerald-300 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10">
//           <CalendarDays size={21} className="shrink-0 text-emerald-600" />
//           <div className="min-w-0 flex-1">
//             <label
//               htmlFor="date"
//               className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400"
//             >
//               Departure
//             </label>
//             <input
//               id="date"
//               type="datetime-local"
//               value={searchPayload.departureTime}
//               onChange={(e) =>
//                 dispatch(setSearchPayload({ departureTime: e.target.value }))
//               }
//               className="w-full min-w-0 border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none focus:ring-0"
//             />
//           </div>
//         </div>

//         {/* Passengers */}
//         <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-all duration-200 hover:border-emerald-300 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10">
//           <Users size={21} className="shrink-0 text-emerald-600" />
//           <div className="min-w-0 flex-1">
//             <label
//               htmlFor="passengers"
//               className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400"
//             >
//               Passengers
//             </label>
//             <select
//               id="passengers"
//               value={searchPayload.seatsRequired}
//               onChange={(e) =>
//                 dispatch(
//                   setSearchPayload({
//                     seatsRequired: Number(e.target.value),
//                   }),
//                 )
//               }
//               className="w-full border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none focus:ring-0"
//             >
//               <option value="1">1 Passenger</option>
//               <option value="2">2 Passengers</option>
//               <option value="3">3 Passengers</option>
//               <option value="4">4 Passengers</option>
//             </select>
//           </div>
//         </div>

//         {/* Search */}
//         <button
//           onClick={handleSearch}
//           className="flex min-h-[68px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-7 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl active:translate-y-0"
//         >
//           <Search size={19} />
//           Search
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SearchBox;


import { CalendarDays, MapPin, Search, Users } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import type { RideSearchPayload } from "../../../types/interface/user/ride.interface";
import { toast } from "sonner";
import { geocodeLocation } from "../../../services/helper/geocodeLocation";

import {
  setSearchPayload,
  userRideSearchThunk,
} from "../../../store/slice/ride.slice";

// Get passenger's current GPS location.
// GeoJSON format: [longitude, latitude]
const getPassengerCoordinates = (): Promise<[number, number]> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coordinates: [number, number] = [
          position.coords.longitude,
          position.coords.latitude,
        ];

        resolve(coordinates);
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            reject(
              new Error("Please allow location access to find nearby drivers."),
            );
            break;

          case error.POSITION_UNAVAILABLE:
            reject(new Error("Your current location is unavailable."));
            break;

          case error.TIMEOUT:
            reject(new Error("Location request timed out. Please try again."));
            break;

          default:
            reject(new Error("Unable to get your current location."));
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      },
    );
  });
};

const SearchBox = () => {
  const dispatch = useAppDispatch();

  const { searchPayload } = useAppSelector((state) => state.ride);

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

      toast.info("Getting your current location...");

      // 1. Get passenger's actual current location
      const passengerCoordinates = await getPassengerCoordinates();

      console.log("Passenger current location:", passengerCoordinates);

      toast.info("Finding your locations...");

      // 2. Get pickup coordinates
      const pickup = await geocodeLocation(searchPayload.pickupAddress);

      // Respect Nominatim's public service rate limit
      await new Promise((resolve) => setTimeout(resolve, 1100));

      // 3. Get destination coordinates
      const drop = await geocodeLocation(searchPayload.dropAddress);

      // 4. Save coordinates in Redux
      dispatch(
        setSearchPayload({
          pickupCoordinates: pickup.coordinates,
          dropCoordinates: drop.coordinates,
          passengerCoordinates,
        }),
      );

      // 5. Prepare backend payload
      const payload: RideSearchPayload = {
        pickupAddress: pickup.address || searchPayload.pickupAddress,
        dropAddress: drop.address || searchPayload.dropAddress,

        pickupCoordinates: pickup.coordinates,
        dropCoordinates: drop.coordinates,

        // Passenger's actual current location
        passengerCoordinates,

        departureTime: new Date(searchPayload.departureTime).toISOString(),
        startTime: searchPayload.startTime,
        endTime: searchPayload.endTime,

        vehicleType: searchPayload.vehicleType,
        seatsRequired: searchPayload.seatsRequired,
      };

      console.log("Final ride search payload:", payload);

      // 6. Search rides
      const response = await dispatch(userRideSearchThunk(payload)).unwrap();

      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    } catch (error: any) {
      console.error("Ride search error:", error);
      toast.error(error?.message || "Failed to search rides.");
    }
  };

  return (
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
                  dispatch(setSearchPayload({ pickupAddress: e.target.value }))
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
                  dispatch(setSearchPayload({ dropAddress: e.target.value }))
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
                dispatch(setSearchPayload({ departureTime: e.target.value }))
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
  );
};

export default SearchBox;