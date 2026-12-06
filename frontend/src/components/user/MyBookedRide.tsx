import { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { getUserBookedRideThunk } from "../../store/slice/driver.slice";
import { socket } from "../../socket/socket";
import { setDriverLocation } from "../../store/slice/booking.slice";
import { CheckCircle, CreditCard, RefreshCw } from "lucide-react";
import {
  createPaymentOrderThunk,
  openPaymentDialog,
  setSelectedBooking,
  verifyPaymentThunk,
} from "../../store/slice/payment.slice";
import PaymentDialog from "../payment/PaymentDialog";
import PayNow from "../payment/PayNow";
import { toast } from "sonner";

// Razorpay TypeScript declaration
declare global {
  interface Window {
    Razorpay?: new (options: any) => {
      open: () => void;
      on: (event: string, callback: (response: any) => void) => void;
    };
  }
}

// Load Razorpay Checkout script
const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]',
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => {
        resolve(Boolean(window.Razorpay));
      });

      existingScript.addEventListener("error", () => {
        resolve(false);
      });

      return;
    }

    const script = document.createElement("script");

    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

// type Coordinates = [number, number]; // [latitude, longitude]

// const MapUpdater = ({ position }: { position: Coordinates }) => {
//   const map = useMap();

//   useEffect(() => {
//     map.setView(position, 14);
//   }, [position, map]);

//   return null;
// };

// const driverIcon = L.divIcon({
//   className: "",
//   html: `<div style="background:#047857;border:3px solid white;border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center;color:white;font-size:19px;box-shadow:0 2px 8px #0005">🚗</div>`,
//   iconSize: [38, 38],
//   iconAnchor: [19, 19],
// });

// const pickupIcon = L.divIcon({
//   className: "",
//   html: `<div style="background:#16a34a;border:3px solid white;border-radius:50%;width:22px;height:22px;box-shadow:0 2px 8px #0005"></div>`,
//   iconSize: [22, 22],
//   iconAnchor: [11, 11],
// });

// const dropIcon = L.divIcon({
//   className: "",
//   html: `<div style="background:#dc2626;border:3px solid white;border-radius:50%;width:22px;height:22px;box-shadow:0 2px 8px #0005"></div>`,
//   iconSize: [22, 22],
//   iconAnchor: [11, 11],
// });

type Coordinates = [number, number];

// Map updater
const MapUpdater = ({ position }: { position: Coordinates }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(position, 14);
  }, [position, map]);

  return null;
};

// Driver icon
const driverIcon = L.divIcon({
  className: "",
  html: `<div style="background:#047857;border:3px solid white;border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center;color:white;font-size:19px;box-shadow:0 2px 8px #0005">🚗</div>`,
  iconSize: [38, 38],
  iconAnchor: [19, 19],
});

// Pickup icon
const pickupIcon = L.divIcon({
  className: "",
  html: `<div style="background:#16a34a;border:3px solid white;border-radius:50%;width:22px;height:22px;box-shadow:0 2px 8px #0005"></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

// Drop icon
const dropIcon = L.divIcon({
  className: "",
  html: `<div style="background:#dc2626;border:3px solid white;border-radius:50%;width:22px;height:22px;box-shadow:0 2px 8px #0005"></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const RoadRoute = ({
  start,
  end,
  color,
}: {
  start: Coordinates;
  end: Coordinates;
  color: string;
}) => {
  const [route, setRoute] = useState<Coordinates[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchRoute = async () => {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch road route");
        }

        const result = await response.json();

        const coordinates = result.routes?.[0]?.geometry?.coordinates;

        if (coordinates) {
          const points: Coordinates[] = coordinates.map(
            ([lng, lat]: [number, number]) => [lat, lng],
          );

          setRoute(points);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Route error:", error);
        }
      }
    };

    fetchRoute();

    return () => controller.abort();
  }, [start[0], start[1], end[0], end[1]]);

  const driverIcon = L.divIcon({
    className: "",
    html: `
    <div style="
      background:#047857;
      border:3px solid white;
      border-radius:50%;
      width:38px;
      height:38px;
      display:flex;
      align-items:center;
      justify-content:center;
      color:white;
      font-size:19px;
      box-shadow:0 2px 8px #0005;
    ">
      🚗
    </div>
  `,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
  });

  return (
    <Polyline
      positions={route.length > 0 ? route : [start, end]}
      pathOptions={{ color, weight: 5 }}
    />
  );
};

const MyBookedRide = () => {
  const dispatch = useAppDispatch();

  const { activeBooking, driverLocation, isLoading, isError, errorMessage } =
    useAppSelector((state) => state.booking);

  // 1. Fetch booking details
  useEffect(() => {
    dispatch(getUserBookedRideThunk());
  }, [dispatch]);

  // 2. Listen for driver's live location
  useEffect(() => {
    if (!activeBooking?._id) return;

    const handleDriverLocation = (data: any) => {
      // Ignore updates for another booking
      if (String(data.bookingId) !== String(activeBooking._id)) {
        return;
      }

      // GeoJSON: [longitude, latitude]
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
  }, [activeBooking?._id, dispatch]);

  // 3. Loading and error handling
  if (isLoading) {
    return (
      <div className="min-h-screen pt-28 p-6">Loading your booking...</div>
    );
  }

  if (isError || errorMessage || !activeBooking) {
    return (
      <div className="min-h-screen pt-28 px-6 text-red-600">
        {errorMessage || "Booking not found"}
      </div>
    );
  }

  // 4. Booking details
  const booking = activeBooking;

  const rideRequest =
    booking.rideRequestId && typeof booking.rideRequestId === "object"
      ? (booking.rideRequestId as {
          driverId?:
            | {
                name?: string;
                phone?: string;
                isVerified?: boolean;
              }
            | string;
          pickupLocation?: {
            coordinates?: number[];
            address?: string;
          };
          dropLocation?: {
            coordinates?: number[];
            address?: string;
          };
        })
      : {};

  const ride: { status?: string } =
    typeof booking.rideId === "object" && booking.rideId !== null
      ? booking.rideId
      : {};

  // Convert GeoJSON [lng, lat] to Leaflet [lat, lng]
  const pickupCoordinates: Coordinates | null =
    rideRequest.pickupLocation?.coordinates?.length === 2
      ? [
          rideRequest.pickupLocation.coordinates[1],
          rideRequest.pickupLocation.coordinates[0],
        ]
      : null;

  const dropCoordinates: Coordinates | null =
    rideRequest.dropLocation?.coordinates?.length === 2
      ? [
          rideRequest.dropLocation.coordinates[1],
          rideRequest.dropLocation.coordinates[0],
        ]
      : null;

  // Redux DriverLocation -> Leaflet coordinates

  const driverCoordinates: Coordinates | null = driverLocation
    ? [driverLocation.latitude, driverLocation.longitude]
    : null;

  const mapCenter = driverCoordinates || pickupCoordinates || dropCoordinates;

  const driver = booking.driver;

  const rideCompleted =
    ride.status === "completed" || booking.bookingStatus === "completed";

  const handleContinuePayment = async (bookingId: string) => {
    try {

      const loaded = await loadRazorpayScript();

      if (!loaded || !window.Razorpay) {
        toast.error("Razorpay failed to load");
        return;
      }

      const order = await dispatch(createPaymentOrderThunk(bookingId)).unwrap();

      const options = {
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: "Sanchari",
        description: "Ride Payment",
        order_id: order.orderId,

        handler: async (response: any) => {
          try {
            await dispatch(
              verifyPaymentThunk({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            ).unwrap();

            // if (response.success) {

            toast.success("Payment successful!");
            // }
            // dispatch(getUserBookedRideThunk());
          } catch(error) {
            // toast.error("Payment verification failed");
            console.log("error in tsx", error);
            
          }
        },

        theme: {
          color: "#059669",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error: any) {
      console.error("PAYMENT ERROR:", error);

      console.error("ERROR MESSAGE:", error?.message);
      console.error("ERROR RESPONSE:", error?.response?.data);

      toast.error(error?.message || "Unable to start payment");
    }
  };
  return (
    <div className="min-h-screen bg-[#f8faf9] px-4 pt-28 pb-10 md:px-8">
      {/* Header */}
      <div className="mx-auto max-w-5xl">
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
            {rideCompleted ? "Completed" : booking.bookingStatus}
          </span>
        </div>

        {/* Driver details */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-800">
            Driver Details
          </h2>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-gray-800">
                {driver?.name || "Driver details unavailable"}
              </p>

              <p className="text-sm text-gray-500">
                {driver?.phone || "Contact details unavailable"}
              </p>

              <p className="mt-1 text-sm text-emerald-700">
                {driver?.isVerified ? "Verified Driver" : "Driver"}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
              Driver assigned
            </div>
          </div>
        </div>

        {/* Pickup and drop */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-bold text-gray-800">Your Route</h2>

          <div className="space-y-4">
            <div className="flex gap-3">
              <span className="mt-1 h-3 w-3 rounded-full bg-emerald-600" />
              <div>
                <p className="text-xs text-gray-500">Pickup</p>
                <p className="font-medium">
                  {rideRequest.pickupLocation?.address ||
                    "Pickup address unavailable"}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="mt-1 h-3 w-3 rounded-full bg-red-600" />
              <div>
                <p className="text-xs text-gray-500">Drop</p>
                <p className="font-medium">
                  {rideRequest.dropLocation?.address ||
                    "Drop address unavailable"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Live Map */}
        <div className="mb-6 overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="flex items-center justify-between p-5">
            <h2 className="font-bold text-gray-800">Live Driver Location</h2>

            <span className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Live tracking
            </span>
          </div>

          {mapCenter ? (
            <div>
              {/* Map */}
              <MapContainer
                center={mapCenter}
                zoom={14}
                scrollWheelZoom
                style={{ height: "400px", width: "100%", zIndex: 0 }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapUpdater position={mapCenter} />

                {/* Driver live location */}
                {driverCoordinates && (
                  <Marker position={driverCoordinates} icon={driverIcon}>
                    <Popup>
                      <strong>Driver's Current Location</strong>
                      <br />
                      Live location
                    </Popup>
                  </Marker>
                )}

                {/* Passenger pickup */}
                {pickupCoordinates && (
                  <Marker position={pickupCoordinates} icon={pickupIcon}>
                    <Popup>Pickup Location</Popup>
                  </Marker>
                )}

                {/* Passenger destination */}
                {dropCoordinates && (
                  <Marker position={dropCoordinates} icon={dropIcon}>
                    <Popup>Drop Location</Popup>
                  </Marker>
                )}

                {/* Green road route: Driver to pickup */}
                {driverCoordinates && pickupCoordinates && (
                  <RoadRoute
                    start={driverCoordinates}
                    end={pickupCoordinates}
                    color="#047857"
                  />
                )}

                {/* Blue road route: Pickup to drop */}
                {pickupCoordinates && dropCoordinates && (
                  <RoadRoute
                    start={pickupCoordinates}
                    end={dropCoordinates}
                    color="#2563eb"
                  />
                )}
              </MapContainer>

              {/* Waiting for driver location */}
              {!driverLocation && (
                <p className="p-3 text-center text-sm text-gray-500">
                  Waiting for the driver's first location update...
                </p>
              )}

              {/* Map Legend */}
              <div className="flex flex-wrap items-center gap-5 p-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-emerald-600" />
                  Driver
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-green-500" />
                  Pickup
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-600" />
                  Drop
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-64 items-center justify-center rounded-2xl bg-white text-gray-500 shadow-sm">
              Waiting for location coordinates...
            </div>
          )}
          {/* ) : (
            <div className="flex h-64 items-center justify-center text-gray-500">
              Waiting for location coordinates...
            </div>
          )}

          {!driverLocation && (
            <p className="p-3 text-center text-sm text-gray-500">
              Waiting for the driver's first location update...
            </p>
          )} */}
        </div>

        {/* Booking summary */}
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-bold text-gray-800">Booking Summary</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Booking ID</span>
              <span>{String(booking._id).slice(-8)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Seats booked</span>
              <span>{booking.seatsBooked}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Total fare</span>
              <span className="font-bold text-emerald-700">
                ₹{booking.fare}
              </span>
            </div>

            {/* <div className="flex justify-between">
              <span className="text-gray-500">Payment status</span>
              <span>{booking.paymentStatus}</span>
            </div> */}

            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 space-y-4">
              {/* Ride Status */}
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Ride Status</span>

                <span
                  className={`font-semibold ${
                    booking.bookingStatus === "completed"
                      ? "text-emerald-600"
                      : booking.bookingStatus === "confirmed"
                        ? "text-blue-600"
                        : "text-gray-600"
                  }`}
                >
                  {booking.bookingStatus === "completed"
                    ? "Completed"
                    : booking.bookingStatus === "confirmed"
                      ? "Confirmed"
                      : booking.bookingStatus}
                </span>
              </div>

              {/* Payment Status */}
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Payment Status</span>

                <span
                  className={`font-semibold ${
                    booking.paymentStatus === "paid"
                      ? "text-emerald-600"
                      : booking.paymentStatus === "pending"
                        ? "text-amber-600"
                        : booking.paymentStatus === "processing"
                          ? "text-blue-600"
                          : booking.paymentStatus === "failed"
                            ? "text-red-600"
                            : "text-gray-600"
                  }`}
                >
                  {booking.paymentStatus === "paid"
                    ? "Paid"
                    : booking.paymentStatus === "pending"
                      ? "Pending"
                      : booking.paymentStatus === "processing"
                        ? "Processing"
                        : booking.paymentStatus === "failed"
                          ? "Failed"
                          : booking.paymentStatus}
                </span>
              </div>

              {/* Fare */}
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Total Fare</span>

                <span className="text-lg font-bold text-gray-900">
                  ₹{booking.fare}
                </span>
              </div>

              {/* Payment Button */}
              {/* {booking.bookingStatus === "confirmed" &&
                booking.paymentStatus === "pending" && (
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(
                        openPaymentDialog({
                          bookingId: booking._id,
                          amount: booking.fare,
                        }),
                      )
                    }
                    className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-md"
                  >
                    <CreditCard size={20} />
                    Pay Now
                  </button>
                )} */}

              {/* <PaymentDialog /> */}

              {/* <PayNow /> */}

              {/* {booking.bookingStatus === "confirmed" &&
                booking.paymentStatus === "processing" && (
                  <button
                    type="button"
                    onClick={() => handleContinuePayment(booking._id)}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-200"
                  >
                    <CreditCard size={20} />
                    Continue Payment
                  </button>
                )}

              {booking.paymentStatus === "failed" && (
                <button
                  type="button"
                  onClick={() =>
                    dispatch(
                      openPaymentDialog({
                        bookingId: booking._id,
                        amount: booking.fare,
                      }),
                    )
                  }
                  className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition-all duration-200"
                >
                  <RefreshCw size={20} />
                  Retry Payment
                </button>
              )}

              {booking.paymentStatus === "paid" && (
                <div className="flex items-center justify-center gap-2 bg-emerald-50 text-emerald-700 font-semibold py-3 rounded-xl">
                  <CheckCircle size={20} />
                  Payment Successful
                </div>
              )} */}
              {/* 
              {booking.bookingStatus === "confirmed" &&
  booking.paymentStatus !== "paid" && (
    <button
      onClick={handlePayNow}
      className="bg-emerald-600 text-white px-6 py-3 rounded-xl"
    >
      Pay Now
    </button>
  )} */}

              {/* Payment Button */}

              {booking.bookingStatus === "confirmed" &&
                booking.paymentStatus !== "paid" && (
                  <button
                    type="button"
                    onClick={() => handleContinuePayment(booking._id)}
                    className="w-full flex items-center justify-center gap-2
                 bg-emerald-600 hover:bg-emerald-700
                 text-white font-semibold py-3 rounded-xl
                 transition-all duration-200 shadow-md"
                  >
                    <CreditCard size={20} />

                    {booking.paymentStatus === "processing"
                      ? "Continue Payment"
                      : booking.paymentStatus === "failed"
                        ? "Retry Payment"
                        : "Pay Now"}
                  </button>
                )}

              {booking.paymentStatus === "paid" && (
                <div
                  className="flex items-center justify-center gap-2
                  bg-emerald-50 text-emerald-700
                  font-semibold py-3 rounded-xl"
                >
                  <CheckCircle size={20} />
                  Payment Successful
                </div>
              )}
            </div>
          </div>

          {rideCompleted && (
            <div className="mt-5 rounded-xl bg-emerald-50 p-4">
              <h3 className="font-bold text-emerald-800">
                Your ride is completed!
              </h3>
              <p className="mt-1 text-sm text-emerald-700">
                Proceed to payment.
              </p>
              {/* Connect your payment flow here */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyBookedRide;
