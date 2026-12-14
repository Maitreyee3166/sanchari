// src/components/driver/activeRide/ActiveRideOverview.tsx

import {
  Car,
  Users,
  CheckCircle,
} from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const ActiveRideOverview = () => {
  const ride = useAppSelector(
    (state) => state.driver.activeRide,
  );

  const passengers = ride?.passengers ?? [];

  return (
    <div className="bg-emerald-50 rounded-xl p-5 border">
      <h3 className="font-bold text-lg mb-4">
        <Car size={20} className="inline mr-2" />
        Ride Overview
      </h3>

      <div className="flex justify-between mb-3 text-sm">
        <span>
          <Users size={16} className="inline mr-2" />
          Passengers
        </span>

        <strong>{passengers.length}</strong>
      </div>

      <div className="flex justify-between text-sm">
        <span>
          <CheckCircle size={16} className="inline mr-2" />
          Ride Status
        </span>

        <strong>{ride?.status ?? "N/A"}</strong>
      </div>
    </div>
  );
};

export default ActiveRideOverview;