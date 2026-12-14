import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  closeRideDialog,
  userRideBookingThunk,
} from "../../../store/slice/ride.slice";


import { ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import type { BookingRequestPayload } from "../../../types/interface/user/booking.interface";

const BookingDialogFooter = () => {
  const dispatch = useAppDispatch();

  const {
    rideDialog,
    searchPayload,
    rideRequestStatuses,
  } = useAppSelector((state) => state.ride);

  const {
    selectedRide,
    rideType,
    seatsRequested,
    isSubmitting,
  } = rideDialog;

  if (!selectedRide) return null;

  const isMatchingRide = rideType === "booked";

  const driver = selectedRide.driver ?? selectedRide;

  const availableSeats = isMatchingRide
    ? selectedRide.availableSeats ?? 0
    : selectedRide.totalSeats ?? 0;

  const originalSeats = Math.max(
    searchPayload.seatsRequired || 1,
    1
  );

  const farePerSeat = searchPayload.totalFare / originalSeats;

  const estimatedFare = Math.ceil(farePerSeat * seatsRequested);

  const targetRideId = isMatchingRide ? selectedRide._id : null;

  const departureTime = isMatchingRide
    ? selectedRide.departureTime
    : searchPayload.departureTime;

    console.log("departureTime", departureTime);
    
  const requestStatus = rideRequestStatuses.find(
    (item) =>
      item.driverId === driver._id &&
      item.rideId === targetRideId
  );

  const isRequestPending = requestStatus?.status === "pending";
  const isRequestAccepted = requestStatus?.status === "accepted";

  const bookingDetails: BookingRequestPayload = {
    driverId: driver._id,

    rideId: isMatchingRide ? selectedRide._id : undefined,

    pickupLocation: {
      address: searchPayload.pickupAddress,
      type: "Point",
      coordinates: searchPayload.pickupCoordinates,
    },

    dropLocation: {
      address: searchPayload.dropAddress,
      type: "Point",
      coordinates: searchPayload.dropCoordinates,
    },

    seatsRequested,
    fare: estimatedFare,
    departureTime
  };

  const handleBookingRequest = async () => {
    try {
      const response = await dispatch(
        userRideBookingThunk(bookingDetails)
      ).unwrap();

      console.log("Booking request successful:", response);

      if (response.success) {
        dispatch(closeRideDialog());
        toast.success(response.message);
      }
    } catch (error: any) {
      console.log("Booking request failed:", error);
      toast.error(error?.message || "Unable to send ride request.");
    }
  };

  return (
    <>
      {/* Booking Information */}
      <div className="flex gap-3 rounded-xl bg-slate-50 p-4">
        <ShieldCheck
          size={20}
          className="shrink-0 text-emerald-600"
        />

        <p className="text-xs leading-relaxed text-slate-600">
          Your ride request will be sent to the driver. Your booking
          is confirmed only after the driver accepts your request.
        </p>
      </div>

      {/* Footer */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => dispatch(closeRideDialog())}
          className="flex-1 rounded-xl border border-slate-200 px-5 py-3 font-bold text-slate-700 transition hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={
            availableSeats < 1 ||
            seatsRequested < 1 ||
            seatsRequested > availableSeats ||
            isSubmitting ||
            isRequestPending ||
            isRequestAccepted
          }
          onClick={handleBookingRequest}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isRequestPending
            ? "Request Sent"
            : isRequestAccepted
              ? "Ride Accepted"
              : isSubmitting
                ? "Sending Request..."
                : "Book Ride"}
        </button>
      </div>
    </>
  );
};

export default BookingDialogFooter;