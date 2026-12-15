interface GeocodingResult {
  lat: string;
  lon: string;
  display_name: string;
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
    // Include West Bengal context.
    const query = `${address.trim()}, West Bengal, India`;

    // Use Sanchari backend instead of calling Nominatim directly.
    const url = new URL("/api/geocode/search", SERVER_URL);

    url.searchParams.set("q", query);

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(
        "Unable to find location. Please try again."
      );
    }

    const results: GeocodingResult[] = await response.json();

    if (!Array.isArray(results) || results.length === 0) {
      throw new Error(`Location not found: ${address}`);
    }

    const location = results[0];

    const longitude = Number(location.lon);
    const latitude = Number(location.lat);

    if (
      !Number.isFinite(longitude) ||
      !Number.isFinite(latitude)
    ) {
      throw new Error("Invalid location coordinates received.");
    }

    const coordinates: [number, number] = [
      longitude,
      latitude,
    ];

    console.log("User Location:", coordinates);

    return {
      address: location.display_name,
      coordinates,
    };

  } catch (error) {
    console.error("Geocoding error:", error);

    throw error instanceof Error
      ? error
      : new Error("Unable to find location.");
  }
};
