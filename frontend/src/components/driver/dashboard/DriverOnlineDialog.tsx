import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  handleCloseDialog,
  setTotalSeats,
  updateAvailabilityThunk,
} from "../../../store/slice/driver.slice";

import { toast } from "sonner";

const DriverOnlineDialog = () => {
  const dispatch = useAppDispatch();

  const { totalSeats, dialog } = useAppSelector(
    (state) => state.driver,
  );

  const handleGoOnline = async () => {
    try {
      const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 30000,
            maximumAge: 0,
          });
        },
      );

      const coordinates: [number, number] = [
        position.coords.longitude,
        position.coords.latitude,
      ];

      const response = await dispatch(
        updateAvailabilityThunk({
          coordinates,
          totalSeats,
          isAvailable: true,
        }),
      ).unwrap();

      if (response.success) {
        dispatch(handleCloseDialog());
        toast.success(response.message);
      }
    } catch (error) {
      console.error("Failed to go online:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to go online. Please try again.",
      );
    }
  };

  if (!dialog.driverAvailableDialog) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="mb-2 text-lg font-bold text-slate-900">
          Go Online
        </h2>

        <p className="mb-4 text-sm text-slate-500">
          Select available passenger seats
        </p>

        <select
          value={totalSeats}
          onChange={(e) =>
            dispatch(setTotalSeats(Number(e.target.value)))
          }
          className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-slate-800 outline-none focus:border-emerald-500"
        >
          {[1, 2, 3, 4, 5, 6].map((seat) => (
            <option key={seat} value={seat}>
              {seat} {seat === 1 ? "Seat" : "Seats"}
            </option>
          ))}
        </select>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => dispatch(handleCloseDialog())}
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 font-semibold text-black transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleGoOnline}
            className="flex-1 rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-white transition hover:bg-emerald-600"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default DriverOnlineDialog;
