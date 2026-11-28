
interface GeocodingResult {
  lat: string;
  lon: string;
  display_name: string;
}

export const geocodeLocation = async (address: string) => {
  if (!address.trim()) {
    throw new Error("Please enter a location.");
  }

  const params = new URLSearchParams({
    q: `${address}, West Bengal, India`,
    format: "jsonv2",
    limit: "1",
    countrycodes: "in",
  });

  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Unable to find location. Please try again.");
  }

  const results: GeocodingResult[] = await response.json();

  if (!results.length) {
    throw new Error(`Location not found: ${address}`);
  }

  const location = results[0];

  console.log("User Location", [
      Number(location.lon),
      Number(location.lat),
    ] as [number, number])
  return {
    address: location.display_name,
    coordinates: [
      Number(location.lon),
      Number(location.lat),
    ] as [number, number],
  };
};
