import {
  X,
  MapPin,
  Users,
  CalendarDays,
  Clock3,
  CarFront,
  ShieldCheck,
  Minus,
  Plus,
  ArrowRight,
  IndianRupee,
  UserRound,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  closeRideDialog,
  setSeatsRequested,
} from "../../store/slice/ride.slice";

const RideDetailsDialog = () => {
  const dispatch = useAppDispatch();

  const { rideDialog, searchPayload } = useAppSelector((state) => state.ride);

  const { open, selectedRide, rideType, seatsRequested, isSubmitting } =
    rideDialog;

  if (!rideDialog.open || !rideDialog.selectedRide) return null;

  // New ride = nearby available driver
  // Booked ride = existing ride with passengers
  const availableSeats =
    rideType === "new"
      ? (selectedRide.totalSeats ?? 0)
      : (selectedRide.availableSeats ?? 0);

  // Driver information
  const driver = selectedRide.driver ?? selectedRide;

  const driverName = driver.name ?? "Driver";

  const driverImage = driver.profileImage ?? driver.image ?? "";

  const vehicle = selectedRide.driverApplication ?? selectedRide.vehicle ?? {};

  const vehicleName =
    vehicle.vehicleModel ?? vehicle.model ?? vehicle.vehicleType ?? "Vehicle";

  const vehicleNumber = vehicle.vehicleNumber ?? "";

  // Search journey information
  const pickupAddress = searchPayload.pickupAddress;

  const dropAddress = searchPayload.dropAddress;

  const departureTime = searchPayload.departureTime;

  // Display estimate only.
  // Backend will calculate the final fare.
  const originalSeats = Math.max(searchPayload.seatsRequired || 1, 1);

  const farePerSeat = searchPayload.totalFare / originalSeats;

  const estimatedFare = Math.ceil(farePerSeat * seatsRequested);

  const handleSeatChange = (value: number) => {
    dispatch(setSeatsRequested(value));
  };

  const handleClose = () => {
    dispatch(closeRideDialog());
  };

  return (
    <div className="overflow-y-hidden overflow-x-hidden scrollbar-hide scrollbarWidth: none fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5">
      {/* <div className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto scrollbar-hide rounded-[2rem] bg-white shadow-2xl"> */}
       <div
  style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
  className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl [&::-webkit-scrollbar]:hidden"
>
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-600 p-6 text-white">
          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10" />

          <div className="relative flex items-start justify-between">
            <div>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
                {rideType === "new" ? "New Ride Request" : "Join Existing Ride"}
              </span>

              <h2 className="mt-4 text-2xl font-extrabold">Book Your Ride</h2>

              <p className="mt-1 text-sm text-emerald-100">
                Review your journey and select seats.
              </p>
            </div>

            <button
              onClick={handleClose}
              className="rounded-full bg-white/15 p-2 transition hover:bg-white/25"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-5 sm:p-7">
          {/* Driver Information */}
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4">
            {driverImage ? (
              <img
                src={driverImage}
                alt={driverName}
                className="h-16 w-16 rounded-2xl object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <UserRound size={30} />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-extrabold text-slate-900">{driverName}</h3>

                {driver.isVerified && (
                  <ShieldCheck size={17} className="text-emerald-600" />
                )}
              </div>

              <p className="mt-1 text-sm text-slate-500">Your ride partner</p>

              <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <CarFront size={15} />
                {vehicleName}
              </div>

              {vehicleNumber && (
                <p className="mt-1 text-xs text-slate-500">{vehicleNumber}</p>
              )}
            </div>
          </div>

          {/* Journey Details */}
          <div>
            <h3 className="mb-4 font-extrabold text-slate-900">Your Journey</h3>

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
                      {pickupAddress || "Pickup location"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Destination
                    </p>

                    <p className="mt-1 font-bold text-slate-900">
                      {dropAddress || "Drop location"}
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

          {/* Seat Selection */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900">Passenger Seats</h3>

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
                  <p className="font-bold text-slate-900">Seats Required</p>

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

          {/* Fare Summary */}
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-extrabold text-slate-900">Estimated Fare</p>

                <p className="mt-1 text-xs text-slate-500">
                  {seatsRequested} seat(s) selected
                </p>
              </div>

              <div className="flex items-center text-2xl font-extrabold text-emerald-700">
                <IndianRupee size={22} />
                {estimatedFare}
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Final fare will be calculated and confirmed by the server.
            </p>
          </div>

          {/* Booking Information */}
          <div className="flex gap-3 rounded-xl bg-slate-50 p-4">
            <ShieldCheck size={20} className="shrink-0 text-emerald-600" />

            <p className="text-xs leading-relaxed text-slate-600">
              Your ride request will be sent to the driver. Your booking is
              confirmed only after the driver accepts your request.
            </p>
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 rounded-xl border border-slate-200 px-5 py-3 font-bold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={
                availableSeats < 1 ||
                seatsRequested < 1 ||
                seatsRequested > availableSeats ||
                isSubmitting
              }
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send Ride Request
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RideDetailsDialog;
