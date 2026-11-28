import { Clock3 } from "lucide-react";
import { useAppSelector } from "../../hooks/useRedux";

import NearbyDriverCard from "./NearbyDriverCard";
import RideCard from "./RideCard";
import RideDetailsDialog from "./RideDetailsDialog";
import DriverDetailsDialog from "./DriverDetailsDialog";

const RideResult = () => {
  const { ride } = useAppSelector((state) => state);

  return (
    <>
      {/* Available Rides */}
      <section className="mx-auto max-w-6xl py-10 sm:px-6 lg:py-14">
        {/* Results Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-slate-900">
                Available rides
              </h2>

              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
                {ride.searchResults.matchingRides.length} rides
              </span>
            </div>

            <p className="mt-1 text-sm text-slate-500">
              Find someone travelling your way.
            </p>
          </div>

          {/* Sort */}
          {/* <button
          className="
            flex w-fit items-center gap-2
            rounded-xl border border-slate-200
            bg-white px-4 py-2.5
            text-sm font-semibold text-slate-700
            shadow-sm transition
            hover:border-emerald-200
            hover:bg-emerald-50
          "
        >
          <Clock3 size={16} className="text-emerald-600" />
          Sort by time
        </button> */}
        </div>

        {/* Ride Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {ride.searchResults.matchingRides.length > 0 ? (
            ride.searchResults.matchingRides.map((ride) => (
              <RideCard key={ride._id} ride={ride} />
            ))
          ) : (
            <p className="text-sm text-slate-500">No matching rides found.</p>
          )}
        </div>
      </section>

      {/* Nearby Drivers */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* <div className="mb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-black text-slate-900">
            Nearby drivers
          </h2>

          <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700">
            {nearbyDrivers.length} drivers
          </span>
        </div>

        <p className="mt-1 text-sm text-slate-500">
          Drivers currently available near your pickup.
        </p>
      </div> */}

        {ride.searchResults.nearbyDrivers.length > 0 && (
          <>
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-black text-slate-900">
                    Nearby drivers
                  </h2>

                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    {ride.searchResults.nearbyDrivers.length} drivers
                  </span>
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  Find available drivers near your pickup location.
                </p>
              </div>

              <button
                type="button"
                className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:bg-slate-50 sm:self-auto"
              >
                <Clock3 size={16} className="text-emerald-600" />
                Nearby first
              </button>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {ride.searchResults.nearbyDrivers.map((driver) => (
                <NearbyDriverCard key={driver._id} driver={driver} />
              ))}
            </div>
          </>
        )}
        {/* <DriverDetailsDialog />
        <RideDetailsDialog /> */}
      </section>
    </>
  );
};

export default RideResult;
