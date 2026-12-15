import {
  CalendarDays,
  CarFront,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
  X,
  UserRound,
  Mail,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { closeDriverDetailsDialog } from "../../../store/slice/ride.slice";

const DriverDetailsDialog = () => {
  const dispatch = useAppDispatch();

  const { driverDetailsDialog, searchPayload } = useAppSelector(
    (state) => state.ride
  );

  console.log("searchPayload in driver Details dialog", searchPayload);
  
  const selectedDriver = driverDetailsDialog.selectedDriver;

  if (!driverDetailsDialog.open || !selectedDriver) return null;

  // Detect whether selected result is a matching ride or nearby driver
  const isMatchingRide = Array.isArray(selectedDriver.bookedUsers);
  
  // Driver information
  const driver = selectedDriver.driver;

  // Vehicle information
  const vehicleModel = selectedDriver.driverApplication?.vehicleModel;

  const vehicleNumber = selectedDriver.driverApplication?.vehicleNumber;

  const vehicleType = selectedDriver.driverApplication?.vehicleType;

  // Available seats
  const availableSeats = isMatchingRide
    ? selectedDriver.availableSeats
    : selectedDriver.totalSeats;



  // Journey information
  // const pickupAddress = isMatchingRide
  //   ? selectedDriver.pickupLocation?.address
  //   : searchPayload.pickupAddress;

  // const dropAddress = isMatchingRide
  //   ? selectedDriver.dropLocation?.address
  //   : searchPayload.dropAddress;

  const departureTime = isMatchingRide
    ? selectedDriver.departureTime
    : searchPayload.departureTime;

  const passengers = selectedDriver.bookedUsers || [];

  const validDepartureDate = departureTime
    ? new Date(departureTime)
    : null;

  const departureDate =
    validDepartureDate &&
    !isNaN(validDepartureDate.getTime())
      ? validDepartureDate
      : null;

  const driverInitials = driver?.name
    ?.split(" ")
    .map((part: string) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleClose = () => {
    dispatch(closeDriverDetailsDialog());
  };

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="driver-details-title"
        onClick={(e) => e.stopPropagation()}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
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

              <h2
                id="driver-details-title"
                className="mt-4 text-2xl font-extrabold"
              >
                {isMatchingRide ? "Ride Details" : "Driver Details"}
              </h2>

              <p className="mt-1 text-sm text-emerald-100">
                {isMatchingRide
                  ? "Meet your driver and fellow passengers."
                  : "Get to know your ride partner before booking."}
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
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
              {driver?.image || driver?.profileImage ? (
                <img
                  src={driver.image || driver.profileImage}
                  alt={driver?.name || "Driver"}
                  className="h-16 w-16 shrink-0 rounded-2xl object-cover"
                />
              ) : (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-2xl font-bold text-emerald-700">
                  {driverInitials || "D"}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {driver?.name || "Driver"}
                  </h3>

                  {driver?.isVerified && (
                    <ShieldCheck
                      size={17}
                      className="text-emerald-600"
                    />
                  )}
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  Your ride partner
                </p>

                <div className="mt-2 flex items-center gap-2 text-xs text-slate-600">
                  <Phone size={14} className="text-emerald-600" />

                  {driver?.phone || "Contact after confirmation"}
                </div>

                {driver?.email && (
                  <div className="mt-2 flex items-center gap-2 text-xs text-slate-600">
                    <Mail size={14} className="text-emerald-600" />
                    <span className="break-all">{driver.email}</span>
                  </div>
                )}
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
                  {vehicleModel || vehicleType || "Vehicle details unavailable"}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Registration Number
                </p>

                <p className="font-semibold text-slate-700">
                  {vehicleNumber || "Not available"}
                </p>

                {vehicleType && (
                  <p className="mt-1 text-xs capitalize text-slate-500">
                    {vehicleType}
                  </p>
                )}
              </div>

              <div className="text-center">
                <Users
                  size={21}
                  className="mx-auto text-emerald-600"
                />

                <p className="mt-1 text-xs text-slate-500">
                  {isMatchingRide ? "Available" : "Total seats"}
                </p>

                <p className="text-xl font-extrabold text-emerald-700">
                  {availableSeats ?? 0}
                </p>
              </div>
            </div>
          </div>

          {/* Existing Passengers - Only Matching Rides */}
          {isMatchingRide && (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900">
                  Travelling Together
                </h3>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {selectedDriver.confirmedBookings ?? passengers.length} booked
                </span>
              </div>

              <div className="space-y-3 rounded-2xl border border-slate-200 p-4">
                {passengers.length > 0 ? (
                  passengers.map((booking: any) => {
                    const passenger = booking.passenger;

                    return (
                      <div
                        key={booking._id}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {passenger?.image ? (
                            <img
                              src={passenger.image}
                              alt={passenger?.name || "Passenger"}
                              className="h-11 w-11 shrink-0 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                              <UserRound size={20} />
                            </div>
                          )}

                          <div className="min-w-0">
                            <p className="truncate font-bold text-slate-800">
                              {passenger?.name || "Passenger"}
                            </p>

                            <p className="text-xs text-slate-500">
                              {booking.seatsBooked}{" "}
                              {booking.seatsBooked === 1
                                ? "seat"
                                : "seats"}{" "}

                              booked
                            </p>
                          </div>
                        </div>

                        <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                          Confirmed
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-slate-500">
                    No confirmed passengers yet.
                  </p>
                )}
              </div>
            </div>
          )}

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
                      {searchPayload.pickupAddress || "Pickup location unavailable"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Destination
                    </p>

                    <p className="mt-1 break-words font-bold text-slate-900">
                      {searchPayload.dropAddress || "Drop location unavailable"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Departure information */}
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2">
                  <CalendarDays
                    size={18}
                    className="shrink-0 text-emerald-600"
                  />

                  <div>
                    <p className="text-xs text-slate-400">
                      Departure Date
                    </p>

                    <p className="text-sm font-bold text-slate-800">
                      {departureDate
                        ? departureDate.toLocaleDateString("en-IN")
                        : "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clock3
                    size={18}
                    className="shrink-0 text-emerald-600"
                  />

                  <div>
                    <p className="text-xs text-slate-400">
                      Departure Time
                    </p>

                    <p className="text-sm font-bold text-slate-800">
                      {departureDate
                        ? departureDate.toLocaleTimeString("en-IN", {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })
                        : "Not available"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ride Information */}
          {isMatchingRide && (
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">
                  Confirmed passengers
                </p>

                <p className="mt-1 text-xl font-extrabold text-slate-900">
                  {selectedDriver.confirmedBookings ?? passengers.length}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">
                  Booked seats
                </p>

                <p className="mt-1 text-xl font-extrabold text-slate-900">
                  {selectedDriver.bookedSeats ?? 0}
                </p>
              </div>
            </div>
          )}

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
            onClick={handleClose}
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

