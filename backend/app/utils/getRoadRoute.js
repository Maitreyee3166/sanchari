
const axios = require("axios");

const getRoadRoute = async (pickupCoordinates, dropCoordinates) => {
  const [pickupLng, pickupLat] = pickupCoordinates;
  const [dropLng, dropLat] = dropCoordinates;

  const url =
    `https://router.project-osrm.org/route/v1/driving/` +
    `${pickupLng},${pickupLat};${dropLng},${dropLat}`;

  const { data } = await axios.get(url, {
    params: {
      overview: "full",
      geometries: "geojson",
      steps: false,
    },
  });

  if (data.code !== "Ok" || !data.routes?.length) {
    throw new Error("Unable to generate road route");
  }

  return data.routes[0].geometry.coordinates;
};

module.exports = getRoadRoute;
