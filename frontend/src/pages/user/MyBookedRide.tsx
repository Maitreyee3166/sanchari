import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { getUserCurrentBookedRideThunk, setDriverLocation } from "../../store/slice/booking.slice";

import BookingHeader from "../../components/user/ride/BookingHeader";
import DriverDetails from "../../components/user/ride/DriverDetails";
import BookingRouteDetails from "../../components/user/ride/BookingRouteDetails";
import BookedRideMap from "../../components/user/ride/BookedRideMap";
import BookingSummary from "../../components/payment/BookingSummary";
import ReviewDialog from "../../components/user/ride/ReviewDialog";
import socket from "../../socket/socket";

const MyBookedRide = () => {
  const dispatch = useAppDispatch();

  const {
    currentBooking,
    isLoading,
    isError,
    errorMessage,
  } = useAppSelector((state) => state.booking);

  // 1. Fetch booking when page loads
  useEffect(() => {
    dispatch(getUserCurrentBookedRideThunk())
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
          })
        );
      } else if (
        typeof data.latitude === "number" &&
        typeof data.longitude === "number"
      ) {
        dispatch(
          setDriverLocation({
            latitude: data.latitude,
            longitude: data.longitude,
          })
        );
      }
    };

    socket.on("driverLocationUpdated", handleDriverLocation);

    return () => {
      socket.off("driverLocationUpdated", handleDriverLocation);
    };
  }, [currentBooking?._id, dispatch]);

  if (isError || errorMessage || !currentBooking) {
    console.log("errorMessage", errorMessage);
    
    return (
      <div className="min-h-screen pt-28 px-6 text-red-600">
        {errorMessage || "Booking not found"}
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-[#f8faf9] px-4 pt-28 pb-10 md:px-8">
      {isLoading && (<div className="min-h-screen pt-28 p-6">
        Loading your booking...
      </div>)}
      <div className="mx-auto max-w-5xl">
        <BookingHeader />
        <DriverDetails />
        <BookingRouteDetails />
        <BookedRideMap />
        <BookingSummary />
      </div>

      <ReviewDialog />
    </div>
  );
};

export default MyBookedRide;
