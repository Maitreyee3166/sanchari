import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { useAppSelector } from "../../../hooks/useRedux";

const JourneyDetailsSection = () => {
  const { selectedRide, rideType } = useAppSelector(
    (state) => state.ride.rideDialog
  );

  const { searchPayload } = useAppSelector((state) => state.ride);

  if (!selectedRide) return null;

  const isMatchingRide = rideType === "booked";

  const departureTime = isMatchingRide
    ? selectedRide.departureTime
    : searchPayload.departureTime;

  return (
    <div>
      <h3 className="mb-4 font-extrabold text-slate-900">
        Your Journey
      </h3>

      <div className="rounded-2xl border border-slate-200 p-5">
        <div className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="rounded-full bg-emerald-100 p-2 text-emerald-700">
              <MapPin size={17} />
            </div>

            <div className="my-2 h-10 border-l-2 border-dashed border-slate-300" />

            <div className="rounded-full bg-rose-100 p-2 text-rose-600">
              <MapPin size={17} />
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Pickup
              </p>

              <p className="mt-1 font-bold text-slate-900">
                {searchPayload.pickupAddress || "Pickup location"}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Destination
              </p>

              <p className="mt-1 font-bold text-slate-900">
                {searchPayload.dropAddress || "Drop location"}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <CalendarDays size={16} className="text-emerald-600" />

            {departureTime
              ? new Date(departureTime).toLocaleDateString()
              : "Departure date"}
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Clock3 size={16} className="text-emerald-600" />

            {departureTime
              ? new Date(departureTime).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "Departure time"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JourneyDetailsSection;