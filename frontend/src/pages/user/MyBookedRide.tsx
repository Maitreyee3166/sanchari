import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import {
  getUserCurrentBookedRideThunk,
  setDriverLocation,
  updateBookingFare,
} from "../../store/slice/booking.slice";
import BookingHeader from "../../components/user/ride/BookingHeader";
import DriverDetails from "../../components/user/ride/DriverDetails";
import BookingRouteDetails from "../../components/user/ride/BookingRouteDetails";
import BookedRideMap from "../../components/user/ride/BookedRideMap";
import BookingSummary from "../../components/payment/BookingSummary";
import ReviewDialog from "../../components/user/ride/ReviewDialog";
import socket from "../../socket/socket";
import { CarFront, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import ChatWindow from "../../components/chat/ChatWindow";
import {
  createChatThunk,
  getMyChatsThunk,
  setActiveChatByBookingId,
} from "../../store/slice/chat.slice";

const MyBookedRide = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { currentBooking, isLoading, isError } = useAppSelector(
    (state) => state.booking,
  );

  const { chats, activeChat } = useAppSelector((state) => state.chat);

  // 1. Fetch booking when page loads
  useEffect(() => {
    dispatch(getUserCurrentBookedRideThunk());
  }, [dispatch]);

  // 2. Listen for ride completion
  useEffect(() => {
    const handleRideCompleted = (data: any) => {
      console.log("Ride completed event received:", data);
      dispatch(getUserCurrentBookedRideThunk());
    };

    socket.on("rideCompleted", handleRideCompleted);

    return () => {
      socket.off("rideCompleted", handleRideCompleted);
    };
  }, [dispatch]);

  // 3. Listen for driver's live location
  useEffect(() => {
    if (!currentBooking?._id) return;

    const handleDriverLocation = (data: any) => {
      if (String(data.bookingId) !== String(currentBooking._id)) {
        return;
      }

      const location = data.location?.coordinates;

      if (location?.length === 2) {
        dispatch(
          setDriverLocation({
            latitude: location[1],
            longitude: location[0],
          }),
        );
      } else if (
        typeof data.latitude === "number" &&
        typeof data.longitude === "number"
      ) {
        dispatch(
          setDriverLocation({
            latitude: data.latitude,
            longitude: data.longitude,
          }),
        );
      }
    };

    socket.on("driverLocationUpdated", handleDriverLocation);

    return () => {
      socket.off("driverLocationUpdated", handleDriverLocation);
    };
  }, [currentBooking?._id, dispatch]);

  // Listen for fare updates when another passenger joins
  useEffect(() => {
    if (!currentBooking?._id) return;

    const handleFareUpdated = (data: {
      bookingId: string;
      fare: number;
      originalFare?: number;
      fareUpdatedAt?: string | null;
      discountPercent?: number;
    }) => {
      console.log("Fare updated event received:", data);

      // Only update this passenger's booking
      if (String(data.bookingId) !== String(currentBooking._id)) {
        return;
      }

      dispatch(
        updateBookingFare({
          bookingId: data.bookingId,
          fare: data.fare,
          originalFare: data.originalFare,
          fareUpdatedAt: data.fareUpdatedAt,
          discountPercent: data.discountPercent,
        }),
      );
    };

    socket.on("fareUpdated", handleFareUpdated);

    return () => {
      socket.off("fareUpdated", handleFareUpdated);
    };
  }, [currentBooking?._id, dispatch]);

  const { user } = useAppSelector((state) => state.auth);

  const bookingId = currentBooking?._id;

  const passengerChat = chats.find(
    (chat) => String(chat.bookingId) === String(bookingId),
  );

  useEffect(() => {
    if (!bookingId) return;

    const initializeChat = async () => {
      try {
        await dispatch(createChatThunk(bookingId)).unwrap();
        await dispatch(getMyChatsThunk()).unwrap();

        dispatch(setActiveChatByBookingId(bookingId));
      } catch (error) {
        console.error("Failed to initialize passenger chat:", error);
      }
    };

    initializeChat();
  }, [bookingId, dispatch]);

  return (
    <>
      <div className="min-h-screen bg-[#f8faf9] px-4 pt-28 pb-10 md:px-8">
        {isLoading && (
          <div className="flex min-h-screen items-center justify-center p-6">
            <CircularProgress />
          </div>
        )}
        {currentBooking ? (
          <>
            <div className="mx-auto max-w-5xl">
              <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
              <BookingHeader />
              <BookingRouteDetails />
              <DriverDetails />
              
              </div>
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">

                {/* Chat Section */}
                <div className="h-[600px] w-full min-w-0 lg:sticky lg:top-24">
                  {passengerChat && user?.id && passengerChat.chatUser ? (
                    <ChatWindow
                      key={passengerChat._id}
                      chatId={passengerChat._id}
                      currentUserId={user.id}
                      chatUser={passengerChat.chatUser}
                    />
                  ) : (
                    <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                      <p className="font-semibold text-slate-700">
                        Initializing chat...
                      </p>
                      <p className="mt-2 text-sm text-slate-500">
                        Please wait while we connect you with your driver.
                      </p>
                    </div>
                  )}
                </div>

                {/* Map Section */}
                <div className="w-full min-w-0 overflow-hidden">
                  <BookedRideMap />
                </div>

              </div>
              <BookingSummary />
            </div>

            <ReviewDialog />
          </>
        ) : (
          <div className="flex mt-28 min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-200 bg-gradient-to-b from-emerald-50/70 to-white px-6 py-12 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-sm">
              <CarFront size={38} strokeWidth={1.7} />
            </div>

            <h3 className="mb-2 text-xl font-bold tracking-tight text-gray-800">
              No Active Booking
            </h3>

            <p className="max-w-sm text-sm leading-6 text-gray-500">
              You don't have any current bookings at the moment. Find your next
              ride and enjoy a comfortable journey with Sanchari!
            </p>

            <button
              onClick={() => navigate("/ride")}
              className="mt-6 flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition-all hover:bg-emerald-700 hover:shadow-lg active:scale-95"
            >
              <Search size={17} />
              Find a Ride
            </button>
          </div>
        )}
        {isError && <p>{isError}</p>}
      </div>
    </>
  );
};

export default MyBookedRide;
