import {
  MapPin,
  User,
  CheckCircle,
} from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const ActiveRidePassengers = () => {
  const passengers = useAppSelector(
    (state) => state.driver.activeRide?.passengers ?? [],
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      <h3 className="font-bold text-xl p-4 border-b bg-blue-950 text-white">
        Passengers ({passengers.length})
      </h3>

      <div className="p-4 space-y-5">
        {passengers.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">
            No passengers found.
          </p>
        ) : (
          passengers.map((item) => (
            <div
              key={item.bookingId}
              className="border-b last:border-0 pb-4"
            >
              <div className="flex justify-between items-center gap-2">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 text-blue-600 rounded-full p-3">
                    <User size={23} />
                  </div>

                  <p className="font-semibold">
                    {item.passenger.name}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm">
                <p className="mb: 2">PICK UP</p>
                <MapPin
                  size={17}
                  className="inline text-emerald-600 mr-2"
                />
                {item.pickupLocation.address}
              </p>

              <p className="mt-10 text-sm">
                <p className="mb: 2">DROP</p>
                <MapPin
                  size={17}
                  className="inline text-red-500 mr-2"
                />
                {item.dropLocation.address}
              </p>

              <div className="flex justify-between">
                <p className="mt-6 text-sm text-gray-500">
                  Seats: {item.seatsBooked}
                </p>

                <p className="mt-6 text-sm text-gray-500">
                  Fare: {item.fare}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActiveRidePassengers;