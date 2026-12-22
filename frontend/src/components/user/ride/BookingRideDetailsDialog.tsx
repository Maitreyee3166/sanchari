  import { X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { closeRideDialog } from "../../../store/slice/ride.slice";

import DriverInfoSection from "./DriverInfoSection";
import JourneyDetailsSection from "./JourneyDetailsSection";
import ExistingPassengersSection from "./ExistingPassengersSection";
import SeatSelectionSection from "./SeatSelectionSection";

import BookingDialogFooter from "./BookingDialogFooter";
import FareSummarySection from "./FareSummarySection";
import { createPortal } from "react-dom";

const BookingRideDetailsDialog = () => {

  const dispatch = useAppDispatch();
  const { rideDialog } = useAppSelector((state) => state.ride);

  if (!rideDialog.open || !rideDialog.selectedRide) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5">
      <div
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-4xl bg-white shadow-2xl [&::-webkit-scrollbar]:hidden"
      >
        {/* Header */}
        <div className="relative overflow-hidden bg-linear-to-br from-emerald-800 via-emerald-700 to-teal-600 p-6 text-white">
          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10" />

          <div className="relative flex items-start justify-between">
            <div>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
                {rideDialog.rideType === "booked"
                  ? "Join Existing Ride"
                  : "New Ride Request"}
              </span>

              <h2 className="mt-4 text-2xl font-extrabold">
                Book Your Ride
              </h2>

              <p className="mt-1 text-sm text-emerald-100">
                Review your journey and select seats.
              </p>
            </div>

            <button
              type="button"
              onClick={() => dispatch(closeRideDialog())}
              className="rounded-full bg-white/15 p-2 transition hover:bg-white/25"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Dialog Content */}
        <div className="space-y-6 p-5 sm:p-7">
          <DriverInfoSection />
          <JourneyDetailsSection />
          <ExistingPassengersSection />
          <SeatSelectionSection />
          <FareSummarySection />
          <BookingDialogFooter />
        </div>
      </div>
    </div>,

    document.body
  );
};

export default BookingRideDetailsDialog;
