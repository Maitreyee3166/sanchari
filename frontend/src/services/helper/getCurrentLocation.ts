// import { toast } from "sonner";
// import axios from "axios";
// import { setSearchPayload } from "../../store/slice/ride.slice";
// import type { AppDispatch } from "../../types/type/redux.type";
// // import type { AppDispatch } from "../../store/store";

// export const handleUseCurrentLocation = async (
//   dispatch: AppDispatch
// ) => {
//   if (!navigator.geolocation) {
//     toast.error("Geolocation is not supported by your browser.");
//     return;
//   }

//   try {
//     toast.info("Getting your current location...");

//     const position = await new Promise<GeolocationPosition>(
//       (resolve, reject) => {
//         navigator.geolocation.getCurrentPosition(
//           resolve,
//           reject,
//           {
//             enableHighAccuracy: true,
//             timeout: 30000,
//             maximumAge: 0,
//           }
//         );
//       }
//     );

//     const { latitude, longitude, accuracy } = position.coords;

//     console.log("Current location:", {
//       latitude,
//       longitude,
//       accuracy,
//     });

//     const coordinates: [number, number] = [
//       longitude,
//       latitude,
//     ];

//     const response = await axios.get(
//       "https://nominatim.openstreetmap.org/reverse",
//       {
//         params: {
//           lat: latitude,
//           lon: longitude,
//           format: "json",
//         },
//       }
//     );

//     const address =
//       response.data.display_name || "Current location";

//     dispatch(
//       setSearchPayload({
//         pickupAddress: address,
//         pickupCoordinates: coordinates,
//       })
//     );

//     toast.success("Current pickup location detected!");

//   } catch (error: any) {
//     console.error("Location error:", error);

//     toast.error(
//       error.code === 1
//         ? "Please allow location permission."
//         : "Unable to detect your current location."
//     );
//   }
// };



export const getCurrentLocation = (): Promise<[number, number]> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const longitude = position.coords.longitude;
        const latitude = position.coords.latitude;

        console.log("Actual GPS:", {
          latitude,
          longitude,
          accuracy: position.coords.accuracy,
        });

        // GeoJSON format: [longitude, latitude]
        resolve([longitude, latitude]);
      },
      (error) => {
        reject(new Error(error.message));
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      }
    );
  });
};
