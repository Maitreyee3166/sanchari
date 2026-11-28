interface RouteResponse {
  routes: {
    geometry: {
      coordinates: [number, number][];
    };
  }[];
}

export const getRoadRoute = async (
  pickup: [number, number],
  drop: [number, number]
): Promise<[number, number][]> => {
  // Coordinates are [longitude, latitude]
  const url = `https://router.project-osrm.org/route/v1/driving/${pickup[0]},${pickup[1]};${drop[0]},${drop[1]}?overview=full&geometries=geojson`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to calculate route");
  }

  const data: RouteResponse = await response.json();

  if (!data.routes?.length) {
    throw new Error("No road route found");
  }

  // Convert OSRM [longitude, latitude] to Leaflet [latitude, longitude]
  return data.routes[0].geometry.coordinates.map(
    ([lng, lat]) => [lat, lng]
  );
};