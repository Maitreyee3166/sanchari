


import {
  CalendarDays,
  CarFront,
  Clock3,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
  Users,
  X,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { closeDriverDetailsDialog, closeRideDialog } from "../../store/slice/ride.slice";

const DriverDetailsDialog = () => {
  const dispatch = useAppDispatch();

  const { driverDetailsDialog, searchPayload, rideDialog } = useAppSelector((state) => state.ride);

  if (!driverDetailsDialog.open || !driverDetailsDialog.selectedDriver) return null;

  console.log("driver in dialog", driverDetailsDialog);
  console.log("driver in dialog searchPayload", searchPayload);

  
return (
  <div
    className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
    onClick={() => dispatch(closeDriverDetailsDialog())}
  >
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.stopPropagation()}
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl [&::-webkit-scrollbar]:hidden"
    >
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-600 p-6 text-white">
        <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10" />

        <div className="relative flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
              <ShieldCheck size={14} />
              Verified Driver
            </span>

            <h2 className="mt-4 text-2xl font-extrabold">
              Driver Details
            </h2>

            <p className="mt-1 text-sm text-emerald-100">
              Get to know your ride partner before booking.
            </p>
          </div>

          <button
            type="button"
            onClick={() => dispatch(closeDriverDetailsDialog())}
            className="rounded-full bg-white/15 p-2 transition hover:bg-white/25"
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-6">

        {/* Driver Information */}
        <div className="rounded-2xl border border-slate-200 p-4">
          <div className="flex items-center gap-4">
            {driverDetailsDialog.selectedDriver.driver.profileImage ? (
              <img
                src={driverDetailsDialog.selectedDriver.driver.profileImage}
                alt={driverDetailsDialog.selectedDriver.driver.name || "Driver"}
                className="h-16 w-16 shrink-0 rounded-2xl object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 text-2xl font-bold">
                {(driverDetailsDialog.selectedDriver.driver.name || "D").charAt(0)}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-extrabold text-slate-900">
                  {driverDetailsDialog.selectedDriver.driver.name || "Driver"}
                </h3>

                <ShieldCheck size={17} className="text-emerald-600" />
              </div>

              <p className="mt-1 text-sm text-slate-500">
                Your ride partner
              </p>

              <div className="mt-2 flex items-center gap-2 text-xs text-slate-600">
                <Phone size={14} className="text-emerald-600" />
                {driverDetailsDialog.selectedDriver.driver.phone ||
                  "Contact after confirmation"}
              </div>
            </div>
          </div>
        </div>

        {/* Vehicle Information */}
        <div>
          <h3 className="mb-3 font-extrabold text-slate-900">
            Vehicle Information
          </h3>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <CarFront size={34} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-bold text-slate-900">
                {driverDetailsDialog.selectedDriver.driverApplication.vehicleModel}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Registration Number
              </p>

              <p className="font-semibold text-slate-700">
                {driverDetailsDialog.selectedDriver.driverApplication.vehicleNumber}
              </p>
            </div>

            <div className="text-center">
              <Users size={21} className="mx-auto text-emerald-600" />
              <p className="mt-1 text-xs text-slate-500">Seats</p>
              <p className="text-xl font-extrabold text-emerald-700">
                {driverDetailsDialog.selectedDriver.totalSeats}
              </p>
            </div>
          </div>
        </div>

        {/* Journey Details */}
        <div>
          <h3 className="mb-3 font-extrabold text-slate-900">
            Journey Details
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
                    Pickup Location
                  </p>
                  <p className="mt-1 break-words font-bold text-slate-900">
                    {searchPayload.pickupAddress || "Pickup location"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Destination
                  </p>
                  <p className="mt-1 break-words font-bold text-slate-900">
                    {searchPayload.dropAddress || "Drop location"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2">
                <CalendarDays size={18} className="text-emerald-600" />
                <div>
                  <p className="text-xs text-slate-400">Departure Date</p>
                  <p className="text-sm font-bold text-slate-800">
                    {searchPayload.departureTime
                      ? new Date(searchPayload.departureTime).toLocaleDateString("en-IN")
                      : "Not available"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock3 size={18} className="text-emerald-600" />
                <div>
                  <p className="text-xs text-slate-400">Departure Time</p>
                  <p className="text-sm font-bold text-slate-800">
                    {searchPayload.departureTime
                      ? new Date(searchPayload.departureTime).toLocaleTimeString(
                          "en-IN",
                          { hour: "2-digit", minute: "2-digit", hour12: true }
                        )
                      : "Not available"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Safety Information */}
        <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-4">
          <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h4 className="font-bold text-slate-900">
              Safe & Reliable Ride
            </h4>
            <p className="text-xs text-slate-500">
              Your safety is our priority.
            </p>
          </div>
        </div>

        {/* Footer */}
        <button
          type="button"
          onClick={() => dispatch(closeDriverDetailsDialog())}
          className="w-full rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white transition hover:bg-emerald-700"
        >
          Close Details
        </button>
      </div>
    </div>
  </div>
);

};

export default DriverDetailsDialog;
