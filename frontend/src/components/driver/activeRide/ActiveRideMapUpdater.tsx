import { useEffect } from "react";
import { useMap } from "react-leaflet";
import type { Coordinates } from "../../../services/helper/activeRideMap.utils";

const ActiveRideMapUpdater = ({
  position,
}: {
  position: Coordinates;
}) => {
  const map = useMap();

  useEffect(() => {
    map.setView(position, 14);
  }, [position, map]);

  return null;
};

export default ActiveRideMapUpdater;