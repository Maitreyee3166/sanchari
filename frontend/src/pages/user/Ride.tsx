// import rideBg from "../../assets/bgimg.png";
// import rideBg from "../../assets/ridebgimg.png";
import rideBg from "../../assets/rideherobg.png";
import BecomeDriver from "../../components/auth/BecomeDriver";
import RideResult from "../../components/user/ride/RideResult";
import RideBottom from "../../components/user/ride/RideBottom";
import { useAppSelector } from "../../hooks/useRedux";
import RideHeader from "../../components/user/ride/RideHeader";
import SearchBox from "../../components/user/ride/SearchBox";
import SearchResultsMap from "../../components/user/ride/SearchResultsMap";
import SanchariBenefits from "../../components/user/ride/SanchariBenefits";

const Ride = () => {
  const { searchPayload, searchCriteria, searchResults } = useAppSelector(
    (state) => state.ride,
  );

  const nearbyDrivers = searchResults?.nearbyDrivers ?? [];
  const matchingRides = searchResults?.matchingRides ?? [];

  return (
    // <main className="min-h-screen bg-slate-50">
    <main className="min-h-screen">
      <section
        className="relative w-full min-h-[560px] bg-cover bg-center"
        style={{
          backgroundImage: `url(${rideBg})`,
        }}
      >
        {/* Very light overall overlay */}
        <div className="absolute inset-0 bg-white/5" />

        {/* Text readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/35 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-2 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          {/* Header */}
          <RideHeader />

          {/* Search Box */}

          <SearchBox />
        </div>
      </section>

      <SanchariBenefits />

      {searchCriteria && (
        <div className="mx-auto my-8 w-full max-w-[1600px] px-6 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_560px]">
            {/* LEFT: RIDE RESULTS */}
            <div className="min-w-0 w-full">
              <RideResult />
            </div>

            {/* RIGHT: ROUTE MAP */}
            <div className="min-w-0 w-full lg:sticky lg:top-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">
                      Your route
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Pickup to destination
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                    <span className="mr-1 inline-block h-2 w-2 rounded-full bg-emerald-500" />
                    Route ready
                  </span>
                </div>

                {searchCriteria && (
                  <SearchResultsMap
                    pickupCoordinates={searchPayload.pickupCoordinates}
                    dropCoordinates={searchPayload.dropCoordinates}
                    pickupAddress={searchPayload.pickupAddress}
                    dropAddress={searchPayload.dropAddress}
                    // passengerLocation={searchPayload.passengerCoordinates}
                    nearbyDrivers={nearbyDrivers}
                    matchingRides={matchingRides}
                  />
                )}

                <div className="space-y-3 border-t border-slate-100 p-4">
                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        Pickup
                      </p>
                      <p className="truncate text-sm font-semibold text-slate-700">
                        {searchPayload.pickupAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        Destination
                      </p>
                      <p className="truncate text-sm font-semibold text-slate-700">
                        {searchPayload.dropAddress}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <BecomeDriver />

      {/* Bottom Info */}
      <RideBottom />
    </main>
  );
};

export default Ride;
