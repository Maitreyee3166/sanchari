// src/components/driver/activeRide/ActiveRideActions.tsx

import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  rideCompletedThunk,
} from "../../../store/slice/driver.slice";

const ActiveRideActions = () => {
  const { bookingId } = useParams<{ bookingId: string }>();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isLoading, activeRide } = useAppSelector(
    (state) => state.driver,
  );

  const handleCompleteRide = async () => {
    if (!bookingId) {
      toast.error("Booking ID is missing");
      return;
    }

    if (activeRide?.status === "completed" || isLoading) {
      return;
    }

    try {
      await dispatch(rideCompletedThunk(bookingId)).unwrap();

      toast.success("Ride completed successfully");
    } catch (error: any) {
      console.error("Complete ride error:", error);

      toast.error(
        error?.message || error || "Failed to complete ride",
      );
    }
  };

  const isCompleted = activeRide?.status === "completed";

  return (
    <div className="flex flex-wrap justify-between items-center gap-4 mt-8">
      <button
        onClick={() => navigate("/driver/ride-requests")}
        className="px-6 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold shadow-sm hover:bg-slate-100 hover:border-slate-400 transition-all duration-200 flex items-center gap-2"
      >
        <ArrowLeft size={19} />
        Back to Requests
      </button>

      <button
        type="button"
        onClick={handleCompleteRide}
        disabled={isCompleted || isLoading}
        className="px-7 py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow-md hover:bg-emerald-700 transition-all duration-200 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center gap-2"
      >
        <CheckCircle size={20} />

        {isCompleted
          ? "Ride Completed"
          : isLoading
            ? "Completing..."
            : "Complete Ride"}
      </button>
    </div>
  );
};

export default ActiveRideActions;