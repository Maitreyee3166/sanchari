
import {
  Clock3,
  Users,
  IndianRupee,
  CarFront,
  Star,
  ShieldCheck,
  XCircle,
} from "lucide-react";

const bookingData = {
  requestId: "REQ10245",
  status: "pending",
  pickup: "Sector V, Salt Lake",
  drop: "Howrah Railway Station",
  date: "29 November 2026",
  time: "10:30 AM",
  seats: 1,
  fare: 450,
  driver: {
    name: "Rahul Sharma",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 4.8,
    totalRides: 120,
    vehicle: "Car",
    vehicleModel: "Swift Dzire",
    vehicleNumber: "WB 06 AB 1234",
    verified: true,
  },
};

const BookingCard = () => {
  const booking = bookingData;

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">

      {/* Header */}
      <div className="p-5 flex justify-between items-center border-b border-slate-100">
        <div>
          <p className="text-xs text-slate-500 font-medium">
            BOOKING ID: {booking.requestId}
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-1">
            Your booking request
          </h2>
        </div>

        <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-amber-100 text-amber-700">
          ● Request Pending
        </span>
      </div>

      {/* Status message */}
      <div className="p-5 bg-emerald-50 border-b border-emerald-100">
        <div className="flex gap-3 items-center">
          <div className="w-11 h-11 rounded-full bg-emerald-100 flex items-center justify-center">
            <Clock3 className="text-emerald-700" size={22} />
          </div>
          <div>
            <h3 className="font-bold text-emerald-900">
              Waiting for driver confirmation
            </h3>
            <p className="text-sm text-emerald-700 mt-1">
              Your request has been sent to the driver.
            </p>
          </div>
        </div>
      </div>

      {/* Journey details */}
      <div className="p-5">
        <h3 className="font-bold text-slate-800 mb-4">
          Journey details
        </h3>

        <div className="flex gap-3">
          <div className="flex flex-col items-center pt-1">
            <div className="w-3 h-3 rounded-full bg-emerald-600" />
            <div className="w-0.5 h-12 bg-slate-300" />
            <div className="w-3 h-3 rounded-full bg-red-500" />
          </div>

          <div className="flex-1 space-y-5">
            <div>
              <p className="text-xs text-slate-500">PICKUP</p>
              <p className="font-semibold text-slate-900">
                {booking.pickup}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">DROP</p>
              <p className="font-semibold text-slate-900">
                {booking.drop}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">
          <div className="bg-slate-50 rounded-xl p-3">
            <Clock3 size={18} className="text-emerald-600 mb-2" />
            <p className="text-xs text-slate-500">Departure</p>
            <p className="text-sm font-semibold">{booking.time}</p>
          </div>

          <div className="bg-slate-50 rounded-xl p-3">
            <Users size={18} className="text-emerald-600 mb-2" />
            <p className="text-xs text-slate-500">Passengers</p>
            <p className="text-sm font-semibold">
              {booking.seats} passenger
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-3 col-span-2 sm:col-span-1">
            <IndianRupee size={18} className="text-emerald-600 mb-2" />
            <p className="text-xs text-slate-500">Estimated fare</p>
            <p className="text-sm font-bold">₹{booking.fare}</p>
          </div>
        </div>
      </div>

      {/* Driver details */}
      <div className="px-5 pb-5">
        <div className="border border-slate-200 rounded-xl p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800">
              Driver details
            </h3>
            {booking.driver.verified && (
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <ShieldCheck size={16} />
                Verified driver
              </span>
            )}
          </div>

          <div className="flex gap-3 items-center">
            <img
              src={booking.driver.image}
              alt={booking.driver.name}
              className="w-14 h-14 rounded-full object-cover"
            />

            <div className="flex-1">
              <p className="font-bold text-slate-900">
                {booking.driver.name}
              </p>
              <div className="flex items-center gap-1 text-sm text-slate-500 mt-1">
                <Star size={14} className="fill-amber-400 text-amber-400" />
                {booking.driver.rating}
                <span>· {booking.driver.totalRides} rides</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-slate-50 rounded-lg p-3">
              <CarFront size={17} className="text-slate-500 mb-1" />
              <p className="text-xs text-slate-500">Vehicle</p>
              <p className="text-sm font-semibold">
                {booking.driver.vehicleModel}
              </p>
            </div>

            <div className="bg-slate-50 rounded-lg p-3">
              <CarFront size={17} className="text-slate-500 mb-1" />
              <p className="text-xs text-slate-500">Vehicle number</p>
              <p className="text-sm font-semibold">
                {booking.driver.vehicleNumber}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel action */}
      <div className="px-5 pb-5">
        <button
          className="w-full flex items-center justify-center gap-2 border border-red-200 text-red-600 hover:bg-red-50 font-semibold rounded-xl py-3 transition"
          onClick={() => alert("Cancel request clicked")}
        >
          <XCircle size={18} />
          Cancel Request
        </button>

        <p className="text-center text-xs text-slate-400 mt-3">
          You can cancel while your request is pending.
        </p>
      </div>
    </div>
  );
};

export default BookingCard;
