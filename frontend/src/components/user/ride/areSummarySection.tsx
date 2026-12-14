import { IndianRupee } from "lucide-react";
import { useAppSelector } from "../../../hooks/useRedux";

const FareSummarySection = () => {
  const { searchPayload } = useAppSelector((state) => state.ride);

  const { seatsRequested } = useAppSelector(
    (state) => state.ride.rideDialog
  );

  const originalSeats = Math.max(searchPayload.seatsRequired || 1, 1);

  const farePerSeat = searchPayload.totalFare / originalSeats;

  const estimatedFare = Math.ceil(farePerSeat * seatsRequested);

  return (
    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-extrabold text-slate-900">
            Estimated Fare
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {seatsRequested} seat(s) selected
          </p>
        </div>

        <div className="flex items-center text-2xl font-extrabold text-emerald-700">
          <IndianRupee size={22} />
          {estimatedFare}
        </div>
      </div>
    </div>
  );
};

export default FareSummarySection;