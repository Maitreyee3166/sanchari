// import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

// import {
//   handleCloseDialog,
//   setTotalSeats,
//   updateAvailabilityThunk,
// } from "../../../store/slice/driver.slice";

// import { toast } from "sonner";

// const DriverOnlineDialog = () => {
//   const dispatch = useAppDispatch();

//   const { totalSeats, dialog } = useAppSelector(
//     (state) => state.driver,
//   );

//   const handleGoOnline = async () => {
//     try {
//       const position = await new Promise<GeolocationPosition>(
//         (resolve, reject) => {
//           navigator.geolocation.getCurrentPosition(resolve, reject, {
//             enableHighAccuracy: true,
//             timeout: 30000,
//             maximumAge: 0,
//           });
//         },
//       );

//       const coordinates: [number, number] = [
//         position.coords.longitude,
//         position.coords.latitude,
//       ];

//       const response = await dispatch(
//         updateAvailabilityThunk({
//           coordinates,
//           totalSeats,
//           isAvailable: true,
//         }),
//       ).unwrap();

//       if (response.success) {
//         dispatch(handleCloseDialog());
//         toast.success(response.message);
//       }
//     } catch (error) {
//       console.error("Failed to go online:", error);

//       toast.error(
//         error instanceof Error
//           ? error.message
//           : "Unable to go online. Please try again.",
//       );
//     }
//   };

//   if (!dialog.driverAvailableDialog) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
//       <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
//         <h2 className="mb-2 text-lg font-bold text-slate-900">
//           Go Online
//         </h2>

//         <p className="mb-4 text-sm text-slate-500">
//           Select available passenger seats
//         </p>

//         <select
//           value={totalSeats}
//           onChange={(e) =>
//             dispatch(setTotalSeats(Number(e.target.value)))
//           }
//           className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-slate-800 outline-none focus:border-emerald-500"
//         >
//           {[1, 2, 3, 4, 5, 6].map((seat) => (
//             <option key={seat} value={seat}>
//               {seat} {seat === 1 ? "Seat" : "Seats"}
//             </option>
//           ))}
//         </select>

//         <div className="mt-6 flex gap-3">
//           <button
//             type="button"
//             onClick={() => dispatch(handleCloseDialog())}
//             className="flex-1 rounded-xl border border-slate-200 px-4 py-3 font-semibold text-black transition hover:bg-slate-50"
//           >
//             Cancel
//           </button>

//           <button
//             type="button"
//             onClick={handleGoOnline}
//             className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-white transition hover:bg-emerald-600"
//           >
//             Confirm
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DriverOnlineDialog;




import { useRef } from "react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  handleCloseDialog,
  setTotalSeats,
  updateAvailabilityThunk,
} from "../../../store/slice/driver.slice";

import {
  startDriverLocationTracking,
} from "../../../services/helper/driverLocationTracker";

import { toast } from "sonner";

// const MAX_ACCURACY_METERS = 250;
const MAX_ACCURACY_METERS = 60000;
const GPS_TIMEOUT_MS = 90000;

// Wait for an accurate GPS reading.
const getAccurateLocation = (): Promise<GeolocationPosition> => {
  return new Promise((resolve, reject) => {
    let watchId: number | null = null;
    let timeoutId: number | null = null;
    let isCompleted = false;

    const cleanup = () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
        watchId = null;
      }

      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
        timeoutId = null;
      }
    };

    const finishWithError = (message: string) => {
      if (isCompleted) return;

      isCompleted = true;
      cleanup();
      reject(new Error(message));
    };

    timeoutId = window.setTimeout(() => {
      finishWithError(
        "Unable to get accurate GPS location. Please try outdoors or use your phone."
      );
    }, GPS_TIMEOUT_MS);

    try {
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          const {
            latitude,
            longitude,
            accuracy,
          } = position.coords;

          console.log("GPS reading:", {
            latitude,
            longitude,
            accuracy,
            timestamp: new Date(position.timestamp).toLocaleString(),
          });

          if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            !Number.isFinite(accuracy)
          ) {
            return;
          }

          // Wait for an acceptable GPS accuracy.
          if (accuracy <= MAX_ACCURACY_METERS) {
            if (isCompleted) return;

            isCompleted = true;
            cleanup();
            resolve(position);
          } else {
            console.warn(
              `Waiting for better GPS accuracy. Current: ${Math.round(accuracy)} metres`
            );
          }
        },

        (error) => {
          finishWithError(
            error.message || "Unable to access device location."
          );
        },

        {
          enableHighAccuracy: true,
          maximumAge: 0,
          timeout: GPS_TIMEOUT_MS,
        }
      );
    } catch (error) {
      finishWithError(
        error instanceof Error
          ? error.message
          : "Unable to start GPS tracking."
      );
    }
  });
};

const DriverOnlineDialog = () => {
  const dispatch = useAppDispatch();

  const { totalSeats, dialog } = useAppSelector(
    (state) => state.driver
  );

  // Prevent duplicate Confirm clicks without useState.
  const isSubmittingRef = useRef(false);

  const handleGoOnline = async () => {
    if (isSubmittingRef.current) return;

    isSubmittingRef.current = true;

    try {
      // 1. Check geolocation support.
      if (!navigator.geolocation) {
        throw new Error(
          "Your browser does not support location services."
        );
      }

      // 2. Check secure connection.
      if (!window.isSecureContext) {
        throw new Error(
          "Location requires HTTPS. Please open Sanchari using a secure URL."
        );
      }

      toast.info("Getting your current GPS location...");

      // 3. Wait for an accurate GPS reading.
      const position = await getAccurateLocation();

      const {
        latitude,
        longitude,
        accuracy,
      } = position.coords;

      console.log("Accepted driver GPS:", {
        latitude,
        longitude,
        accuracy,
      });

      // 4. GeoJSON requires [longitude, latitude].
      const coordinates: [number, number] = [
        longitude,
        latitude,
      ];

      console.log("Sending driver coordinates:", coordinates);

      // 5. Save location and make driver online.
      const response = await dispatch(
        updateAvailabilityThunk({
          coordinates,
          totalSeats,
          isAvailable: true,
        })
      ).unwrap();

      if (!response.success) {
        throw new Error(
          response.message || "Unable to go online."
        );
      }

      // 6. Start continuous location tracking.
      startDriverLocationTracking(
        coordinates,

        async (updatedCoordinates) => {
          console.log(
            "Updating driver location:",
            updatedCoordinates
          );

          await dispatch(
            updateAvailabilityThunk({
              coordinates: updatedCoordinates,
              totalSeats,
              isAvailable: true,
            })
          ).unwrap();
        }
      );

      // 7. Close dialog.
      dispatch(handleCloseDialog());

      toast.success(
        response.message || "You are now online."
      );

    } catch (error) {
      console.error("Failed to go online:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to go online. Please try again."
      );

    } finally {
      isSubmittingRef.current = false;
    }
  };

  if (!dialog.driverAvailableDialog) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">

        <h2 className="mb-2 text-lg font-bold text-slate-900">
          Go Online
        </h2>

        <p className="mb-4 text-sm text-slate-500">
          Select available passenger seats
        </p>

        <select
          value={totalSeats}
          onChange={(e) =>
            dispatch(setTotalSeats(Number(e.target.value)))
          }
          className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-slate-800 outline-none focus:border-emerald-500"
        >
          {[1, 2, 3, 4, 5, 6].map((seat) => (
            <option key={seat} value={seat}>
              {seat} {seat === 1 ? "Seat" : "Seats"}
            </option>
          ))}
        </select>

        <div className="mt-6 flex gap-3">

          <button
            type="button"
            onClick={() => dispatch(handleCloseDialog())}
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 font-semibold text-black transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleGoOnline}
            className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-white transition hover:bg-emerald-600"
          >
            Confirm
          </button>

        </div>
      </div>
    </div>
  );
};

export default DriverOnlineDialog;
