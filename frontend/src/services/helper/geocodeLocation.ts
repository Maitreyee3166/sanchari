// interface GeocodingResult {
//   lat: string;
//   lon: string;
//   display_name: string;
// }

// const SERVER_URL = import.meta.env.VITE_SERVER_URL;

// export const geocodeLocation = async (address: string) => {
//   if (!address.trim()) {
//     throw new Error("Please enter a location.");
//   }

//   if (!SERVER_URL) {
//     throw new Error("Backend URL is not configured.");
//   }

//   try {
//     // Include West Bengal context.
//     const query = `${address.trim()}, West Bengal, India`;

//     // Use Sanchari backend instead of calling Nominatim directly.
//     // const url = new URL("/api/geocode/search", SERVER_URL);

//     const url = new URL("/ride/search", SERVER_URL);
// // const url = new URL("/geocode/search", SERVER_URL);

//     url.searchParams.set("q", query);

//     const response = await fetch(url.toString(), {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//       },
//     });

//     if (!response.ok) {
//       throw new Error(
//         "Unable to find location. Please try again."
//       );
//     }

//     const results: GeocodingResult[] = await response.json();

//     if (!Array.isArray(results) || results.length === 0) {
//       throw new Error(`Location not found: ${address}`);
//     }

//     const location = results[0];

//     const longitude = Number(location.lon);
//     const latitude = Number(location.lat);

//     if (
//       !Number.isFinite(longitude) ||
//       !Number.isFinite(latitude)
//     ) {
//       throw new Error("Invalid location coordinates received.");
//     }

//     const coordinates: [number, number] = [
//       longitude,
//       latitude,
//     ];

//     console.log("User Location:", coordinates);

//     return {
//       address: location.display_name,
//       coordinates,
//     };

//   } catch (error) {
//     console.error("Geocoding error:", error);

//     throw error instanceof Error
//       ? error
//       : new Error("Unable to find location.");
//   }
// };

// import api from "../../api/api";

// interface GeocodingResult {
//   lat: number;
//   lon: number;
//   display_name: string;
//   coordinates: [number, number];
// }

// const SERVER_URL = import.meta.env.VITE_SERVER_URL;

// export const geocodeLocation = async (address: string) => {
//   if (!address.trim()) {
//     throw new Error("Please enter a location.");
//   }

//   if (!SERVER_URL) {
//     throw new Error("Backend URL is not configured.");
//   }

//   try {
//     const query = `${address.trim()}, West Bengal, India`;

//     const url = new URL("/ride/location/search", SERVER_URL);
//     url.searchParams.set("q", query);

//     const response = await api.get(url.toString());

//     if (!response.data.success) {
//       throw new Error(response.data.message || "Unable to find location.");
//     }

//     const location: GeocodingResult = response.data.data?.[0];

//     if (!location) {
//       throw new Error(`Location not found: ${address}`);
//     }

//     return {
//       address: location.display_name,
//       coordinates: location.coordinates,
//     };
//   } catch (error: any) {
//     console.error("Geocoding error:", error);

//     throw new Error(
//       error?.response?.data?.message ||
//       error.message ||
//       "Unable to find location."
//     );
//   }
// };





import api from "../../api/api";

interface GeocodingResult {
  lat: number;
  lon: number;
  display_name: string;
  coordinates: [number, number];
}

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

export const geocodeLocation = async (address: string) => {
  if (!address.trim()) {
    throw new Error("Please enter a location.");
  }

  if (!SERVER_URL) {
    throw new Error("Backend URL is not configured.");
  }

  try {
    const query = `${address.trim()}, West Bengal, India`;

    const url = new URL("/ride/location/search", SERVER_URL);

    const response = await api.get(url.toString(), {
      params: {
        q: query,
      },
      timeout: 20000,
    });

    if (!response.data?.success) {
      throw new Error(
        response.data?.message || "Unable to find location."
      );
    }

    const location: GeocodingResult | undefined =
      response.data.data?.[0];

    if (!location) {
      throw new Error(`Location not found: ${address}`);
    }

    return {
      address: location.display_name,
      coordinates: location.coordinates,
    };
  } catch (error: any) {
    console.error("Geocoding error:", error);

    throw new Error(
      error?.response?.data?.message ||
      error?.message ||
      "Unable to find location."
    );
  }
};
