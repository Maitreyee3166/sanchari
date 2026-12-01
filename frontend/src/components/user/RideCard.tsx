import {
  ArrowRight,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Users,
  Clock,
  CarFront,
  UserRound,
} from "lucide-react";
import type React from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import {
  openDriverDetailsDialog,
  openRideDialog,
} from "../../store/slice/ride.slice";
import DriverDetailsDialog from "./DriverDetailsDialog";
import RideDetailsDialog from "./RideDetailsDialog";
// import type { MatchingRide } from "../../types/interface/user/matchride.interface";

interface rideCardProps {
  // ride: MatchingRide;
  ride: any;
}

const RideCard: React.FC<rideCardProps> = ({ ride }) => {

  const dispatch = useAppDispatch();

  const { searchPayload, rideRequestStatuses } = useAppSelector(
    (state) => state.ride
  );

  console.log("ride in ride card", ride);
  console.log("driver in ride card", ride._id);
  console.log("ride id in ride card", ride._id);

  const driver = ride.driver;

  const passengers = ride.bookedUsers || [];

  const departureDate = ride.departureTime
    ? new Date(ride.departureTime)
    : null;

  const date = departureDate?.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const time = departureDate?.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const driverInitials = driver?.name
    ?.split(" ")
    .map((name: string) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const requestStatus = rideRequestStatuses.find(
    (item) => item.driverId === ride.driverId && item.rideId === ride._id,
  );

  console.log("requestStatus in ride card", requestStatus);

  const discountedFare =
    searchPayload.totalDiscountedFare ?? searchPayload.totalFare;

  return (
    <>
      <div className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <CalendarDays size={15} className="text-emerald-600" />
              <span>{date || "Date unavailable"}</span>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <Clock size={17} className="text-emerald-600" />
              <span className="text-xl font-black text-slate-900">
                {time || "Time unavailable"}
              </span>
            </div>
          </div>

          {/* <div className="rounded-2xl bg-emerald-50 px-4 py-2 text-right">
          <p className="text-xs text-slate-400">Price per seat</p>
          <p className="text-lg font-black text-emerald-700">
            ₹{searchPayload.totalFare}
          </p>
        </div> */}

          {/* <div className="rounded-2xl bg-emerald-50 px-4 py-2 text-right">
            <p className="text-xs text-slate-500">Price per seat</p>

            <div className="flex items-center justify-end gap-2">
              <span className="text-sm text-slate-400 line-through">
                ₹{searchPayload.totalFare}
              </span>

              <span className="text-lg font-black text-emerald-700">
                ₹{searchPayload.totalDiscountedFare}
              </span>
            </div>

            <p className="text-xs font-semibold text-emerald-600">
              Save ₹
              {searchPayload.totalFare - searchPayload.totalDiscountedFare}
            </p>
          </div> */}

          <div className="rounded-2xl bg-emerald-50 px-4 py-2 text-right">
            <p className="text-xs text-slate-500">Price per seat</p>

            <div className="flex items-center justify-end gap-2">
              {discountedFare < searchPayload.totalFare && (
                <span className="text-sm text-slate-400 line-through">
                  ₹{searchPayload.totalFare}
                </span>
              )}

              <span className="text-lg font-black text-emerald-700">
                ₹{discountedFare}
              </span>
            </div>

            {discountedFare < searchPayload.totalFare && (
              <p className="text-xs font-semibold text-emerald-600">
                Save ₹{searchPayload.totalFare - discountedFare}
              </p>
            )}
          </div>
        </div>

        {/* Route */}
        <div className="my-6 flex gap-4">
          <div className="flex flex-col items-center">
            <div className="h-3 w-3 rounded-full border-2 border-emerald-600 bg-white" />
            <div className="my-1 h-10 border-l-2 border-dashed border-slate-300" />
            <MapPin size={17} className="fill-emerald-600 text-emerald-600" />
          </div>

          <div className="flex flex-1 flex-col justify-between gap-7">
            <div>
              <p className="text-xs text-slate-400">Pickup</p>
              <p className="font-bold text-slate-800">
                {ride.pickupLocation?.address || "Pickup unavailable"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Destination</p>
              <p className="font-bold text-slate-800">
                {ride.dropLocation?.address || "Destination unavailable"}
              </p>
            </div>
          </div>
        </div>

        {/* Your Route */}
        <div className="my-6 flex gap-4">
          <div className="flex flex-col items-center">
            <div className="h-3 w-3 rounded-full border-2 border-emerald-600 bg-white" />
            <div className="my-1 h-10 border-l-2 border-dashed border-slate-300" />
            <MapPin size={17} className="fill-emerald-600 text-emerald-600" />
          </div>

          <div className="flex flex-1 flex-col justify-between gap-7">
            <div>
              <p className="text-xs text-slate-400">Your Pickup</p>
              <p className="font-bold text-slate-800">
                {searchPayload.pickupAddress || "Pickup unavailable"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Your Destination</p>
              <p className="font-bold text-slate-800">
                {searchPayload.dropAddress || "Destination unavailable"}
              </p>
            </div>
          </div>
        </div>

        {/* Driver */}
        <div className="border-t border-slate-100 pt-5">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            Your driver
          </p>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {driver?.image ? (
                <img
                  src={driver.image}
                  alt={driver.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-emerald-500 to-teal-700 font-bold text-white">
                  {driverInitials || "D"}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-bold text-slate-900">
                    {driver?.name || "Driver"}
                  </p>

                  {driver?.isVerified && (
                    <ShieldCheck size={16} className="text-emerald-600" />
                  )}
                </div>

                <p className="mt-1 text-xs text-slate-500">
                  {ride.driverApplication.vehicleModel ||
                    ride.driverApplication.vehicleType ||
                    "Vehicle details unavailable"}
                </p>

                {ride.driverApplication.vehicleNumber && (
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {ride.driverApplication.vehicleNumber}
                  </p>
                )}
              </div>
            </div>

            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              Verified
            </span>
          </div>
        </div>

        {/* Already booked passengers */}
        <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users size={17} className="text-emerald-600" />
              <p className="text-sm font-bold text-slate-800">
                Travelling together
              </p>
            </div>

            <span className="text-xs text-slate-500">
              {ride.confirmedBookings || 0} booked
            </span>
          </div>

          {passengers.length > 0 ? (
            <div className="space-y-3">
              {passengers.map((booking: any) => (
                <div
                  key={booking._id}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    {booking.passenger?.image ? (
                      <img
                        src={booking.passenger.image}
                        alt={booking.passenger.name}
                        className="h-9 w-9 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500">
                        <UserRound size={17} />
                      </div>
                    )}

                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {booking.passenger?.name || "Passenger"}
                      </p>
                      <p className="text-xs text-slate-500">
                        {booking.seatsBooked}{" "}
                        {booking.seatsBooked === 1 ? "seat" : "seats"} booked
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-medium text-emerald-700">
                    Confirmed
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500">
              No confirmed passengers yet.
            </p>
          )}
        </div>

        {/* Available seats */}
        <div className="mt-5 flex items-center justify-between rounded-2xl bg-emerald-50 p-3">
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <Users size={17} className="text-emerald-600" />
            <span className="font-semibold">
              {ride.availableSeats}{" "}
              {ride.availableSeats === 1 ? "seat" : "seats"} available
            </span>
          </div>
        </div>

        {/* Bottom Action */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 p-3 sm:flex-nowrap">
          <button
            onClick={() => dispatch(openDriverDetailsDialog(ride))}
            className="flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            View Driver
            <ArrowRight size={17} />
          </button>

          {/* <button
            onClick={() =>
              dispatch(
                openRideDialog({
                  ride: driver,
                  rideType: "new",
                }),
              )
            }
            disabled={requestStatus?.status === "pending"}
            className={`flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition ${
              requestStatus?.status === "pending"
                ? "cursor-not-allowed bg-slate-400"
                : "bg-emerald-600 hover:bg-emerald-700"
            }`}
          >
            <CarFront size={17} />
            {requestStatus?.status === "pending" ? "Request Sent" : "Book Ride"}
          </button> */}

          <button
            disabled={requestStatus?.status === "pending"}
            className={`flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition ${
              requestStatus?.status === "pending"
                ? "cursor-not-allowed bg-slate-400"
                : "bg-emerald-600 hover:bg-emerald-700"
            }`}
            onClick={() =>
              dispatch(
                openRideDialog({
                  ride: ride,
                  rideType: "booked",
                }),
              )
            }
          >
            <CarFront size={17} />
            {requestStatus?.status === "pending" ? "Request Sent" : "Join Ride"}
          </button>
        </div>
      </div>
      <DriverDetailsDialog />
      <RideDetailsDialog />
    </>
  );
};

export default RideCard;
