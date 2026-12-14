
import { useAppSelector } from "../../hooks/useRedux";
import BookingPayment from "./BookingPayment";

const BookingSummary = () => {
  const { currentBooking } = useAppSelector(
    (state) => state.booking
  );

  if (!currentBooking) return null;

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 font-bold text-gray-800">
        Booking Summary
      </h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Booking ID</span>
          <span>{String(currentBooking._id).slice(-8)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Seats booked</span>
          <span>{currentBooking.seatsBooked}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Ride Status</span>
          <span className="font-semibold capitalize">
            {(currentBooking as any).rideId?.status ||
              currentBooking.bookingStatus}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Payment Status</span>

          <span className="font-semibold capitalize">
            {currentBooking.paymentStatus}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Total Fare</span>

          <span className="text-lg font-bold text-emerald-700">
            ₹{currentBooking.fare}
          </span>
        </div>

        <div className="pt-2">
          <BookingPayment />
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;