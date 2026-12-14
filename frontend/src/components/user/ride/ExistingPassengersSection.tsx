import { UserRound } from "lucide-react";
import { useAppSelector } from "../../../hooks/useRedux";

const ExistingPassengersSection = () => {
  const { selectedRide, rideType } = useAppSelector(
    (state) => state.ride.rideDialog
  );

  if (
    rideType !== "booked" ||
    !selectedRide ||
    !Array.isArray(selectedRide.bookedUsers) ||
    selectedRide.bookedUsers.length === 0
  ) {
    return null;
  }

  return (
    <div>
      <h3 className="mb-3 font-extrabold text-slate-900">
        Passengers Already Joined
      </h3>

      <div className="space-y-3 rounded-2xl border border-slate-200 p-4">
        {selectedRide.bookedUsers.map((booking: any) => (
          <div key={booking._id} className="flex items-center gap-3">
            {booking.passenger?.image ? (
              <img
                src={booking.passenger.image}
                alt={booking.passenger.name}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                <UserRound size={20} />
              </div>
            )}

            <div className="flex-1">
              <p className="text-sm font-bold text-slate-800">
                {booking.passenger?.name ?? "Passenger"}
              </p>

              <p className="text-xs text-slate-500">
                {booking.seatsBooked} seat(s)
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExistingPassengersSection;