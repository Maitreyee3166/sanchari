import { useAppSelector } from "../../../hooks/useRedux";
import { isRideCompleted } from "../../../services/helper/booking";


const BookingHeader = () => {
  const { currentBooking } = useAppSelector(
    (state) => state.booking
  );

  if (!currentBooking) return null;

  const completed = isRideCompleted(currentBooking);

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold text-emerald-900">
          Your Booked Ride
        </h1>

        <p className="text-sm text-gray-500">
          Track your driver and booking details
        </p>
      </div>

      <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
        {completed ? "Completed" : currentBooking.bookingStatus}
      </span>
    </div>
  );
};

export default BookingHeader;