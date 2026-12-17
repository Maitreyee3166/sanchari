import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  MessageCircle,
  UserRound,
  Flag,
} from "lucide-react";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  rideCompletedThunk,
} from "../../../store/slice/driver.slice";

import {
  createChatThunk,
  getMyChatsThunk,
} from "../../../store/slice/chat.slice";

import ChatWindow from "../../chat/ChatWindow";

const ActiveRideActions = () => {
  const { bookingId } = useParams<{ bookingId: string }>();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isLoading, activeRide } = useAppSelector(
    (state) => state.driver
  );

  const { user } = useAppSelector((state) => state.auth);

  const currentPassenger = activeRide?.passengers?.find(
    (item) => String(item.bookingId) === String(bookingId)
  );

  const passengerChat = useAppSelector((state) =>
    state.chat.chats.find(
      (chat) => String(chat.bookingId) === String(bookingId)
    )
  );

  const isCompleted = activeRide?.status === "completed";

  // CREATE OR RETRIEVE CHAT FOR THIS BOOKING
  useEffect(() => {
    if (!bookingId) return;

    let cancelled = false;

    const initializeChat = async () => {
      try {
        await dispatch(createChatThunk(bookingId)).unwrap();

        if (!cancelled) {
          await dispatch(getMyChatsThunk()).unwrap();
        }
      } catch (error) {
        console.error("Chat initialization error:", error);
      }
    };

    initializeChat();

    return () => {
      cancelled = true;
    };
  }, [bookingId, dispatch]);

  // COMPLETE CURRENT BOOKING
  const handleCompleteRide = async () => {
    if (!bookingId) {
      toast.error("Booking ID is missing");
      return;
    }

    if (isCompleted || isLoading) return;

    try {
      await dispatch(rideCompletedThunk(bookingId)).unwrap();

      toast.success("Ride completed successfully");
    } catch (error: any) {
      console.error("Complete ride error:", error);

      toast.error(
        error?.message || error || "Failed to complete ride"
      );
    }
  };

  return (
    <div className="space-y-5">

      {/* CHAT CARD */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
              <MessageCircle size={20} className="text-emerald-600" />
            </div>

            <div>
              <h3 className="font-bold text-slate-800">
                Passenger Chat
              </h3>
              <p className="text-xs text-slate-500">
                Communicate with your passenger
              </p>
            </div>
          </div>

          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Private Chat
          </span>
        </div>

        <div className="p-3 sm:p-4">
          {passengerChat && user?.id && passengerChat.chatUser ? (
            <ChatWindow
              key={passengerChat._id}
              chatId={passengerChat._id}
              currentUserId={user.id}
              chatUser={passengerChat.chatUser}
            />
          ) : (
            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl bg-slate-50 px-5 py-8 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                <MessageCircle
                  size={23}
                  className="text-emerald-600"
                />
              </div>

              <p className="font-semibold text-slate-700">
                Connecting chat...
              </p>

              <p className="mt-1 max-w-[240px] text-xs leading-5 text-slate-500">
                Preparing a private conversation with your passenger.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* COMPLETE RIDE CARD */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="font-bold text-slate-800">
            Ride Actions
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Manage this passenger's booking
          </p>
        </div>

        <div className="space-y-5 p-5">

          {/* PASSENGER INFORMATION */}
          <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100">
              <UserRound
                size={21}
                className="text-emerald-700"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-500">
                Complete ride for
              </p>

              <p className="truncate font-bold text-slate-800">
                {currentPassenger?.passenger?.name ?? "Passenger"}
              </p>
            </div>

            {isCompleted && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle size={13} />
                Completed
              </span>
            )}
          </div>

          {/* ACTION BUTTONS */}
          <div className="space-y-3">

            <button
              type="button"
              onClick={handleCompleteRide}
              disabled={isCompleted || isLoading || !currentPassenger}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-emerald-700/25 disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-none"
            >
              <Flag size={19} />

              {isCompleted
                ? "Ride Completed"
                : isLoading
                  ? "Completing Ride..."
                  : "Complete Ride"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/driver/ride-requests")}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50"
            >
              <ArrowLeft size={17} />
              Back to Requests
            </button>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ActiveRideActions;
