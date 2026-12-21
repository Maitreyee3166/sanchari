// import { CalendarDays, MapPin, Search, Users } from "lucide-react";

// import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

// import type { RideSearchPayload } from "../../../types/interface/user/ride.interface";
// import { toast } from "sonner";
// import { geocodeLocation } from "../../../services/helper/geocodeLocation";

// import {
//   setSearchPayload,
//   userRideSearchThunk,
// } from "../../../store/slice/ride.slice";

// // const getPassengerCoordinates = (): Promise<[number, number]> => {
// //   return new Promise((resolve, reject) => {
// //     if (!navigator.geolocation) {
// //       reject(new Error("Geolocation is not supported by your browser."));
// //       return;
// //     }

// //     navigator.geolocation.getCurrentPosition(
// //       (position) => {
// //         const coordinates: [number, number] = [
// //           position.coords.longitude,
// //           position.coords.latitude,
// //         ];

// //         resolve(coordinates);
// //       },
// //       (error) => {
// //         switch (error.code) {
// //           case error.PERMISSION_DENIED:
// //             reject(
// //               new Error("Please allow location access to find nearby drivers."),
// //             );
// //             break;

// //           case error.POSITION_UNAVAILABLE:
// //             reject(new Error("Your current location is unavailable."));
// //             break;

// //           case error.TIMEOUT:
// //             reject(new Error("Location request timed out. Please try again."));
// //             break;

// //           default:
// //             reject(new Error("Unable to get your current location."));
// //         }
// //       },
// //       {
// //         enableHighAccuracy: true,
// //         timeout: 15000,
// //         maximumAge: 0,
// //       },
// //     );
// //   });
// // };

// const SearchBox = () => {
//   const dispatch = useAppDispatch();

//   const { searchPayload } = useAppSelector((state) => state.ride);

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

//       toast.info("Getting your current location...");

//       // 1. Get passenger's actual current location
//       // const passengerCoordinates = await getPassengerCoordinates();

//       // console.log("Passenger current location:", passengerCoordinates);

//       toast.info("Finding your locations...");

//       // 2. Get pickup coordinates
//       const pickup = await geocodeLocation(searchPayload.pickupAddress);

//       // Respect Nominatim's public service rate limit
//       await new Promise((resolve) => setTimeout(resolve, 1100));

//       // 3. Get destination coordinates
//       const drop = await geocodeLocation(searchPayload.dropAddress);

//       // 4. Save coordinates in Redux
//       dispatch(
//         setSearchPayload({
//           pickupCoordinates: pickup.coordinates,
//           dropCoordinates: drop.coordinates,
//           // passengerCoordinates,
//         }),
//       );

//       // 5. Prepare backend payload
//       const payload: RideSearchPayload = {
//         pickupAddress: pickup.address || searchPayload.pickupAddress,
//         dropAddress: drop.address || searchPayload.dropAddress,

//         pickupCoordinates: pickup.coordinates,
//         dropCoordinates: drop.coordinates,

//         // Passenger's actual current location
//         // passengerCoordinates,

//         departureTime: new Date(searchPayload.departureTime).toISOString(),
//         startTime: searchPayload.startTime,
//         endTime: searchPayload.endTime,

//         vehicleType: searchPayload.vehicleType,
//         seatsRequired: searchPayload.seatsRequired,
//       };

//       console.log("Final ride search payload:", payload);

//       // 6. Search rides
//       const response = await dispatch(userRideSearchThunk(payload)).unwrap();

//       if (response.success) {
//         toast.success(response.message);
//       } else {
//         toast.error(response.message);
//       }
//     } catch (error: any) {
//       console.error("Ride search error:", error);
//       toast.error(error?.message || "Failed to search rides.");
//     }
//   };

//   return (
//     <div className="mx-auto w-[75vw] max-w-7xl rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-white via-white to-emerald-50/60 shadow-2xl shadow-emerald-900/5 sm:p-5">
//       {/* Search Heading */}
//       <div className="mb-2 flex items-center gap-3">
//         <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
//           <Search size={22} />
//         </div>
//         <div>
//           <h3 className="text-lg font-extrabold tracking-tight text-slate-800">
//             Find Your Ride
//           </h3>
//           <p className="text-xs font-medium text-slate-400">
//             Choose your journey details to explore available rides
//           </p>
//         </div>
//       </div>

//       <div className="flex flex-col gap-4">
//         {/* FIRST ROW: FROM AND TO */}
//         <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//           {/* FROM */}
//           <div className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:shadow-md focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-focus-within:bg-emerald-100">
//               <MapPin size={22} />
//             </div>

//             <div className="min-w-0 flex-1">
//               <label
//                 htmlFor="from"
//                 className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.15em] text-emerald-700"
//               >
//                 Pickup Location
//               </label>
//               <input
//                 id="from"
//                 value={searchPayload.pickupAddress}
//                 onChange={(e) =>
//                   dispatch(setSearchPayload({ pickupAddress: e.target.value }))
//                 }
//                 placeholder="Where are you starting?"
//                 className="w-full border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400 focus:ring-0"
//               />
//             </div>
//           </div>

//           {/* TO */}
//           <div className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-teal-300 hover:shadow-md focus-within:border-teal-500 focus-within:ring-4 focus-within:ring-teal-500/10">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition-colors group-focus-within:bg-teal-100">
//               <MapPin size={22} />
//             </div>

//             <div className="min-w-0 flex-1">
//               <label
//                 htmlFor="to"
//                 className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.15em] text-teal-700"
//               >
//                 Destination
//               </label>
//               <input
//                 id="to"
//                 value={searchPayload.dropAddress}
//                 onChange={(e) =>
//                   dispatch(setSearchPayload({ dropAddress: e.target.value }))
//                 }
//                 placeholder="Where do you want to go?"
//                 className="w-full border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400 focus:ring-0"
//               />
//             </div>
//           </div>
//         </div>

//         {/* SECOND ROW: DEPARTURE AND PASSENGERS */}
//         <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//           {/* DEPARTURE */}
//           <div className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:shadow-md focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-focus-within:bg-emerald-100">
//               <CalendarDays size={22} />
//             </div>

//             <div className="min-w-0 flex-1">
//               <label
//                 htmlFor="date"
//                 className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.15em] text-emerald-700"
//               >
//                 Departure Date & Time
//               </label>
//               <input
//                 id="date"
//                 type="datetime-local"
//                 value={searchPayload.departureTime}
//                 onChange={(e) =>
//                   dispatch(setSearchPayload({ departureTime: e.target.value }))
//                 }
//                 className="w-full min-w-0 border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none focus:ring-0"
//               />
//             </div>
//           </div>

//           {/* PASSENGERS */}
//           <div className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:shadow-md focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-focus-within:bg-emerald-100">
//               <Users size={22} />
//             </div>

//             <div className="min-w-0 flex-1">
//               <label
//                 htmlFor="passengers"
//                 className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.15em] text-emerald-700"
//               >
//                 Passengers
//               </label>
//               <select
//                 id="passengers"
//                 value={searchPayload.seatsRequired}
//                 onChange={(e) =>
//                   dispatch(
//                     setSearchPayload({ seatsRequired: Number(e.target.value) }),
//                   )
//                 }
//                 className="w-full cursor-pointer border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none focus:ring-0"
//               >
//                 <option value="1">1 Passenger</option>
//                 <option value="2">2 Passengers</option>
//                 <option value="3">3 Passengers</option>
//                 <option value="4">4 Passengers</option>
//                 <option value="5">5 Passengers</option>
//                 <option value="6">6 Passengers</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* FULL WIDTH SEARCH BUTTON */}
//         <button
//           type="button"
//           onClick={handleSearch}
//           className="group relative flex min-h-[58px] w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#073B3A] via-[#0e6e6b] to-[#123B50] px-6 text-base font-extrabold tracking-wide text-white shadow-lg shadow-emerald-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-700/25 active:translate-y-0"
//         >
//           <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
//           <Search
//             size={21}
//             className="relative transition-transform duration-300 group-hover:scale-110"
//           />
//           <span className="relative">Search Available Rides</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SearchBox;



import { CalendarDays, MapPin, Search, Users } from "lucide-react";
import { useForm } from "react-hook-form";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import type { RideSearchFormValues, RideSearchPayload } from "../../../types/interface/user/ride.interface";
import { toast } from "sonner";
import { geocodeLocation } from "../../../services/helper/geocodeLocation";

import {
  setSearchPayload,
  userRideSearchThunk,
} from "../../../store/slice/ride.slice";
import { CircularProgress } from "@mui/material";


const SearchBox = () => {
  const dispatch = useAppDispatch();

  const { searchPayload } = useAppSelector((state) => state.ride);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RideSearchFormValues>({
    defaultValues: {
      pickupAddress: searchPayload.pickupAddress || "",
      dropAddress: searchPayload.dropAddress || "",
      departureTime: searchPayload.departureTime || "",
      seatsRequired: searchPayload.seatsRequired || 1,
    },
  });

  const onSubmit = async (data: RideSearchFormValues) => {
    try {
      // 1. Save submitted form values in Redux
      dispatch(
        setSearchPayload({
          pickupAddress: data.pickupAddress.trim(),
          dropAddress: data.dropAddress.trim(),
          departureTime: data.departureTime,
          seatsRequired: data.seatsRequired,
        }),
      );

      toast.info("Finding your locations...");

      // 2. Get pickup coordinates
      const pickup = await geocodeLocation(data.pickupAddress.trim());

      // Respect Nominatim's public service rate limit
      await new Promise((resolve) => setTimeout(resolve, 1100));

      // 3. Get destination coordinates
      const drop = await geocodeLocation(data.dropAddress.trim());

      // 4. Save coordinates in Redux
      dispatch(
        setSearchPayload({
          pickupCoordinates: pickup.coordinates,
          dropCoordinates: drop.coordinates,
        }),
      );

      // 5. Prepare backend payload
      const payload: RideSearchPayload = {
        pickupAddress: pickup.address || data.pickupAddress.trim(),
        dropAddress: drop.address || data.dropAddress.trim(),

        pickupCoordinates: pickup.coordinates,
        dropCoordinates: drop.coordinates,

        departureTime: new Date(data.departureTime).toISOString(),

        startTime: searchPayload.startTime,
        endTime: searchPayload.endTime,

        vehicleType: searchPayload.vehicleType,
        seatsRequired: data.seatsRequired,
      };

      console.log("Final ride search payload:", payload);

      // 6. Search rides
      const response = await dispatch(
        userRideSearchThunk(payload),
      ).unwrap();

      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }

    } catch (error: unknown) {
      console.error("Ride search error:", error);

      const message =
        error instanceof Error
          ? error.message
          : "Failed to search rides.";

      toast.error(message);
    }

    reset()
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto w-[75vw] max-w-7xl rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-white via-emerald-50/60 to-emerald-30/60 shadow-2xl shadow-emerald-900/5 sm:p-5"
    >
      {/* Search Heading */}
      <div className="mb-2 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <Search size={22} />
        </div>

        <div>
          <h3 className="text-lg font-extrabold tracking-tight text-slate-800">
            Find Your Ride
          </h3>

          <p className="text-xs font-medium text-slate-400">
            Choose your journey details to explore available rides
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* FIRST ROW: FROM AND TO */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* FROM */}
          <div className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:shadow-md focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-focus-within:bg-emerald-100">
              <MapPin size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <label
                htmlFor="from"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.15em] text-emerald-700"
              >
                Pickup Location
              </label>

              <input
                id="from"
                {...register("pickupAddress", {
                  required: "Please enter pickup location.",
                  validate: (value) =>
                    !!value.trim() || "Pickup location cannot be empty.",
                })}
                placeholder="Where are you starting?"
                className="w-full border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400 focus:ring-0"
              />

              {errors.pickupAddress && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.pickupAddress.message}
                </p>
              )}
            </div>
          </div>

          {/* TO */}
          <div className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-teal-300 hover:shadow-md focus-within:border-teal-500 focus-within:ring-4 focus-within:ring-teal-500/10">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition-colors group-focus-within:bg-teal-100">
              <MapPin size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <label
                htmlFor="to"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.15em] text-teal-700"
              >
                Destination
              </label>

              <input
                id="to"
                {...register("dropAddress", {
                  required: "Please enter destination.",
                  validate: (value) =>
                    !!value.trim() || "Destination cannot be empty.",
                })}
                placeholder="Where do you want to go?"
                className="w-full border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400 focus:ring-0"
              />

              {errors.dropAddress && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.dropAddress.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* SECOND ROW: DEPARTURE AND PASSENGERS */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* DEPARTURE */}
          <div className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:shadow-md focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-focus-within:bg-emerald-100">
              <CalendarDays size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <label
                htmlFor="date"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.15em] text-emerald-700"
              >
                Departure Date & Time
              </label>

              <input
                id="date"
                type="datetime-local"
                {...register("departureTime", {
                  required: "Please select departure date and time.",
                })}
                className="w-full min-w-0 border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none focus:ring-0"
              />

              {errors.departureTime && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.departureTime.message}
                </p>
              )}
            </div>
          </div>

          {/* PASSENGERS */}
          <div className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:shadow-md focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-focus-within:bg-emerald-100">
              <Users size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <label
                htmlFor="passengers"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.15em] text-emerald-700"
              >
                Passengers
              </label>

              <select
                id="passengers"
                {...register("seatsRequired", {
                  valueAsNumber: true,
                  required: true,
                  min: {
                    value: 1,
                    message: "At least 1 passenger is required.",
                  },
                  max: {
                    value: 6,
                    message: "Maximum 6 passengers allowed.",
                  },
                })}
                className="w-full cursor-pointer border-none bg-transparent p-0 text-sm font-semibold text-slate-700 outline-none focus:ring-0"
              >
                <option value={1}>1 Passenger</option>
                <option value={2}>2 Passengers</option>
                <option value={3}>3 Passengers</option>
                <option value={4}>4 Passengers</option>
                <option value={5}>5 Passengers</option>
                <option value={6}>6 Passengers</option>
              </select>

              {errors.seatsRequired && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.seatsRequired.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* FULL WIDTH SEARCH BUTTON */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative flex min-h-[58px] w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-900 via-teal-800 to-cyan-900 px-6 text-base font-extrabold tracking-wide text-white shadow-lg shadow-emerald-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-700/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          {isSubmitting ? <CircularProgress sx={{ color: "white" }} /> : (
            <>
              <Search
                size={21}
                className="relative transition-transform duration-300 group-hover:scale-110"
              />

              <span className="relative">
                Search Available Rides
              </span> </>)}
        </button>
      </div>
    </form>
  );
};

export default SearchBox;
