import { Minus, Plus, Users } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { setSeatsRequested } from "../../../store/slice/ride.slice";

const SeatSelectionSection = () => {
  const dispatch = useAppDispatch();

  const { selectedRide, rideType, seatsRequested } = useAppSelector(
    (state) => state.ride.rideDialog
  );

  if (!selectedRide) return null;

  const availableSeats =
    rideType === "booked"
      ? selectedRide.availableSeats ?? 0
      : selectedRide.totalSeats ?? 0;

  const handleSeatChange = (value: number) => {
    if (value < 1 || value > availableSeats) return;

    dispatch(setSeatsRequested(value));
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-extrabold text-slate-900">
          Passenger Seats
        </h3>

        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          {availableSeats} Available
        </span>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-slate-100 p-3">
            <Users size={22} className="text-slate-700" />
          </div>

          <div>
            <p className="font-bold text-slate-900">
              Seats Required
            </p>

            <p className="text-xs text-slate-500">
              Select passenger count
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            disabled={seatsRequested <= 1}
            onClick={() => handleSeatChange(seatsRequested - 1)}
            className="rounded-full border border-slate-200 p-2 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus size={17} />
          </button>

          <span className="min-w-5 text-center text-lg font-extrabold text-slate-900">
            {seatsRequested}
          </span>

          <button
            type="button"
            disabled={seatsRequested >= availableSeats}
            onClick={() => handleSeatChange(seatsRequested + 1)}
            className="rounded-full bg-emerald-600 p-2 text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={17} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeatSelectionSection;