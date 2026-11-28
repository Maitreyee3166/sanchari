import {
  ArrowRight,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import type React from "react";


interface rideCardProps {
  ride: any;
}

const RideCard: React.FC<rideCardProps> = ({ ride }) => {

    return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl sm:p-6">
      {/* Top */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays size={15} />
            <span>{ride.date}</span>
          </div>

          <div className="mt-2 flex items-center gap-3">
            <span className="text-xl font-black text-slate-900">
              {ride.time}
            </span>

            <span className="text-sm text-slate-400">
              {ride.duration}
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-emerald-50 px-4 py-2 text-right">
          <p className="text-xs text-slate-400">From</p>
          <p className="text-lg font-black text-emerald-700">
            {ride.price}
          </p>
        </div>
      </div>

      {/* Route */}
      <div className="my-6 flex gap-4">
        <div className="flex flex-col items-center">
          <div className="h-3 w-3 rounded-full border-2 border-emerald-600 bg-white" />

          <div className="my-1 h-10 border-l-2 border-dashed border-slate-300" />

          <MapPin
            size={17}
            className="fill-emerald-600 text-emerald-600"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-7">
          <div>
            <p className="text-xs text-slate-400">Pickup</p>
            <p className="font-bold text-slate-800">{ride.from}</p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Destination</p>
            <p className="font-bold text-slate-800">{ride.to}</p>
          </div>
        </div>
      </div>

      {/* Driver */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 font-bold text-white">
            {ride.initials}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold text-slate-900">
                {ride.driver}
              </p>

              <ShieldCheck
                size={15}
                className="text-emerald-600"
              />
            </div>

            <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
              <span><Star size={15}
                className="text-emerald-600" /> {ride.rating}</span>
              <span>•</span>
              <span>{ride.rides} rides</span>
            </div>
          </div>
        </div>

        <div className="hidden text-right sm:block">
          <p className="text-xs text-slate-400">Car</p>
          <p className="font-semibold text-slate-700">
            {ride.car}
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-50 p-3">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Users size={17} className="text-emerald-600" />
          <span>
            {ride.seats} {ride.seats === 1 ? "seat" : "seats"} available
          </span>
        </div>

        <button className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700">
          View ride
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
 
}

export default RideCard;
