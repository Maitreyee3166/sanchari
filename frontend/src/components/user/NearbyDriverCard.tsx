import {
  MapPin,
  Users,
  Car,
  CircleCheck,
  Clock3,
  CalendarDays,
  ShieldCheck,
  Star,
  ArrowRight,
  MapPinned,
  IndianRupee,
  Dot,
  CarFront,
} from "lucide-react";
import type { NearbyDriver } from "../../types/interface/user/ride.interface";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import {
  openDriverDetailsDialog,
  openRideDialog,
} from "../../store/slice/ride.slice";
import RideDetailsDialog from "./RideDetailsDialog";
import DriverDetailsDialog from "./DriverDetailsDialog";

export interface NearbyDriversCardProps {
  driver: NearbyDriver;
}

const NearbyDriverCard: React.FC<NearbyDriversCardProps> = ({ driver }) => {
  const dispatch = useAppDispatch();

  const { searchPayload } = useAppSelector((state) => state.ride);

  const formatTime = (time: string) =>
    new Date(time).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  const getDayLabel = (time: string) => {
    const rideDate = new Date(time);
    const today = new Date();

    if (rideDate.toDateString() === today.toDateString()) {
      return "Today";
    }

    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    if (rideDate.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow";
    }

    return rideDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
  };

  const getTimeDifference = (start: string, end: string) => {
    const difference = new Date(end).getTime() - new Date(start).getTime();

    return {
      hours: Math.floor(difference / 3600000),
      minutes: Math.floor((difference % 3600000) / 60000),
      totalMinutes: difference / 60000,
    };
  };

  const timeDifference = getTimeDifference(
    searchPayload.startTime,
    searchPayload.departureTime,
  );

  const handleViewRide = (driver: any, type: "booked" | "new") => {
    dispatch(
      openRideDialog({
        ride: driver,
        rideType: type,
      }),
    );
  };

  return (
    <>
      <section>
        <div className="mx-auto w-full max-w-6xl">
          {/* Driver Cards */}
          {/* {nearbyDrivers.length > 0 ? ( */}
          {/* <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"> */}
          <div>
            {/* {nearbyDrivers.map((driver) => ( */}
            <div
              // key={driver._id}
              className="w-full min-w-0 rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 text-lg font-bold text-white">
                    {driver.driver?.name?.charAt(0)?.toUpperCase() || "D"}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <p className="truncate font-bold text-slate-900">
                        {driver.driver?.name}
                      </p>

                      {driver.driver?.isVerified && (
                        <ShieldCheck
                          size={15}
                          className="shrink-0 text-emerald-600"
                        />
                      )}
                    </div>

                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                      <span className="text-emerald-600">Verified driver</span>
                    </div>
                  </div>
                </div>

                {/* Distance and Fare */}
                <div className="grid w-full grid-cols-2 gap-2 sm:w-auto sm:min-w-[220px]">
                  <div className="rounded-xl bg-emerald-50 px-3 py-3 text-center">
                    <p className="text-xs font-medium text-slate-500">
                      Distance
                    </p>
                    <p className="mt-1 whitespace-nowrap text-lg font-black text-emerald-700">
                      {(driver.distance / 1000).toFixed(1)} km
                    </p>
                  </div>

                  <div className="rounded-xl bg-emerald-50 px-3 py-3 text-center">
                    <p className="text-xs font-medium text-slate-500">Fare</p>
                    <p className="mt-1 flex items-center justify-center gap-1 whitespace-nowrap text-lg font-black text-emerald-700">
                      <IndianRupee size={17} />
                      {searchPayload.totalFare}
                    </p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="mt-7 space-y-5">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="h-3.5 w-3.5 rounded-full border-2 border-emerald-500 bg-white" />
                    <span className="mt-1 h-7 border-l-2 border-dashed border-slate-300" />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Pickup</p>
                    <p className="font-bold text-slate-900">
                      {searchPayload?.pickupAddress}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MapPin
                    size={16}
                    className="shrink-0 fill-emerald-600 text-emerald-600"
                  />

                  <div>
                    <p className="text-xs text-slate-400">Your destination</p>
                    <p className="font-bold text-slate-900">
                      {searchPayload?.dropAddress}
                    </p>
                  </div>
                </div>
              </div>

              {/* Driver Details */}
              <div className="my-7 border-t border-slate-100" />

              {/* Availability and Distance */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                {/* Left Content */}
                <div className="min-w-0">
                  {/* <div className="flex items-center text-sm font-medium text-slate-500">
                    <Dot size={40} className="shrink-0 text-green-800" />
                    Available now
                  </div> */}
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users size={18} className="shrink-0 text-emerald-600" />

                    <span>
                      {driver.totalSeats}{" "}
                      {driver.totalSeats === 1 ? "seat" : "seats"} available
                    </span>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-xs capitalize text-slate-400">
                    {driver.driverApplication?.vehicleType}
                  </p>

                  <p className="font-bold text-slate-800">
                    {driver.driverApplication?.vehicleModel}
                  </p>
                </div>
              </div>

              {/* Bottom Action */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 p-3 sm:flex-nowrap">           

                <button
                  onClick={() => dispatch(openDriverDetailsDialog(driver))}
                  className="flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
                
                >
                  
                  View Driver
                  <ArrowRight size={17} />
                </button>

                {/* <RideDetailsDialog /> */}
                {/* Book Ride button */}
                <button
                  onClick={() =>
                    dispatch(
                      openRideDialog({
                        ride: driver,
                        rideType: "new",
                      }),
                    )
                  }
                  className="flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
                
                >
                  <CarFront size={17} />
                  Book Ride
                </button>
                
              </div>
            </div>
            {/* ))} */}
          </div>
          {/* ) : ( */}
          {/* <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
            <MapPinned size={40} className="mx-auto text-slate-300" />

            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No nearby drivers
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Try searching for another pickup location.
            </p>
          </div> */}
          {/* )} */}
        </div>
        <DriverDetailsDialog />
         <RideDetailsDialog />
      </section>
    </>
  );
};

export default NearbyDriverCard;
