import { useAppSelector } from "../../../hooks/useRedux";

// interface BookingRouteDetailsProps {
//   pickupAddress?: string;
//   dropAddress?: string;
// }

const BookingRouteDetails = () => {

  const { currentBooking } = useAppSelector(
    (state) => state.booking
  );

  return (
    <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 font-bold text-gray-800">Your Route</h2>

      <div className="space-y-4">
        <div className="flex gap-3">
          <span className="mt-1 h-3 w-3 rounded-full bg-emerald-600" />
          <div>
            <p className="text-xs text-gray-500">Pickup</p>
            <p className="font-medium">
              {currentBooking?.rideId?.pickupLocation?.address}
              {/* {pickupAddress || "Pickup address unavailable"} */}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <span className="mt-1 h-3 w-3 rounded-full bg-red-600" />
          <div>
            <p className="text-xs text-gray-500">Drop</p>
            <p className="font-medium">
              {/* {dropAddress || "Drop address unavailable"} */}
              {currentBooking?.rideId?.dropLocation?.address}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingRouteDetails;
