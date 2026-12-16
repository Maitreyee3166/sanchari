
import { addNotification } from "../store/slice/notification.slice";
import socket from "./socket";

// All notification events emitted by the backend.
const notificationEvents = [
  "rideRequestReceived",
  "rideRequestSent",
  "newPassengerJoinedRequest",
  "rideRequestAccepted",
  "rideRequestRejected",
  "rideRequestCancelled",
  "rideCompleted",
  "fareUpdated",
] as const;

type NotificationEvent = (typeof notificationEvents)[number];

type NotificationDispatch = (
  action: ReturnType<typeof addNotification>
) => unknown;

interface SocketNotificationData {
  id?: string;

  title?: string;
  message?: string;
  type?: string;

  rideRequestId?: string;
  rideId?: string;
  bookingId?: string;

  driverId?: string;
  passengerId?: string;
  newPassengerId?: string;

  fare?: number;
  seatsBooked?: number;

  bookingStatus?: string;
  paymentStatus?: string;

  tripCompletedAt?: string;
  isRideFullyCompleted?: boolean;

  createdAt?: string;
}

// Store exact handlers to prevent duplicate listeners.
const notificationHandlers: Partial<
  Record<
    NotificationEvent,
    (data: SocketNotificationData) => void
  >
> = {};

// Register Socket.IO listeners.
export const registerSocketListeners = (
  dispatch: NotificationDispatch
) => {
  // Remove previously registered listeners.
  removeSocketListeners();

  notificationEvents.forEach((event) => {
    const handler = (data: SocketNotificationData = {}) => {
      console.log("SOCKET EVENT RECEIVED:", event);
      console.log("Notification data:", data);

      let title = data.title || "Ride Notification";
      let message =
        data.message || "You have a new notification";

      // Customize notification messages.
      switch (event) {
        case "rideRequestAccepted":
          title = "Ride Request Accepted";
          message =
            data.message ||
            "The driver accepted your ride request.";
          break;

        case "newPassengerJoinedRequest":
          title = "New Passenger Joined";
          message =
            data.message ||
            "A new passenger joined your scheduled ride.";
          break;

        case "rideCompleted":
          title = "Ride Completed";
          message =
            data.message ||
            "Your ride has been completed. You can proceed with payment.";
          break;

        case "rideRequestRejected":
          title = "Ride Request Rejected";
          message =
            data.message ||
            "Your ride request was rejected.";
          break;

        case "rideRequestCancelled":
          title = "Ride Request Cancelled";
          message =
            data.message ||
            "A ride request has been cancelled.";
          break;

        case "rideRequestReceived":
          title = "New Ride Request";
          message =
            data.message ||
            "You have received a new ride request.";
          break;

        case "rideRequestSent":
          title = "Ride Request Sent";
          message =
            data.message ||
            "Your ride request has been sent successfully.";
          break;
      }

      // Dispatch notification to Redux.
      dispatch(
        addNotification({
          id:
            data.id ||
            `${event}-${data.bookingId || data.rideId || Date.now()}`,

          title,
          message,

          type: event,

          rideRequestId: data.rideRequestId,
          rideId: data.rideId,
          bookingId: data.bookingId,

          driverId: data.driverId,
          passengerId:
            data.passengerId || data.newPassengerId,

          createdAt:
            data.createdAt || new Date().toISOString(),

          read: false,
        })
      );
    };

    // Save handler reference.
    notificationHandlers[event] = handler;

    // Attach listener.
    socket.on(event, handler);
  });

  // Connect socket if not already connected.
  if (!socket.connected) {
    socket.connect();
  }

  console.log("Socket notification listeners registered.");
};

// Remove only listeners registered by this file.
export const removeSocketListeners = () => {
  notificationEvents.forEach((event) => {
    const handler = notificationHandlers[event];

    if (handler) {
      socket.off(event, handler);

      delete notificationHandlers[event];
    }
  });

  console.log("Socket notification listeners removed.");
};




// import { addNotification } from "../store/slice/notification.slice";
// import socket from "./socket";

// const notificationEvents = [
//   "rideRequestReceived",
//   "rideRequestSent",
//   "newPassengerJoinedRequest",
//   "rideRequestAccepted",
//   "rideRequestRejected",
//   "rideRequestCancelled",
//   "rideCompleted",
// ] as const;

// type NotificationEvent = (typeof notificationEvents)[number];

// type NotificationDispatch = (
//   action: ReturnType<typeof addNotification>
// ) => unknown;

// interface SocketNotificationData {
//   id?: string;
//   title?: string;
//   message?: string;
//   rideRequestId?: string;
//   driverId?: string;
//   passengerId?: string;
//   rideId?: string;
//   createdAt?: string;
// }

// // Store only our notification handlers.
// const notificationHandlers: Partial<
//   Record<
//     NotificationEvent,
//     (data: SocketNotificationData) => void
//   >
// > = {};

// // Register notification listeners.
// export const registerSocketListeners = (
//   dispatch: NotificationDispatch
// ) => {
//   // Remove previous notification handlers only.
//   removeSocketListeners();

//   notificationEvents.forEach((event) => {
//     const handler = (data: SocketNotificationData) => {
//       console.log("🔔 EVENT RECEIVED:", event);
//       console.log("Notification data:", data);

//       dispatch(
//         addNotification({
//           id: data.id || `${event}-${Date.now()}`,
//           title: data.title || "Ride notification",
//           message: data.message || "You have a new notification",
//           type: event,
//           rideRequestId: data.rideRequestId,
//           driverId: data.driverId,
//           passengerId: data.passengerId,
//           rideId: data.rideId,
//           createdAt: data.createdAt || new Date().toISOString(),
//           read: false,
//         })
//       );
//     };

//     notificationHandlers[event] = handler;

//     socket.on(event, handler);
//   });
// };

// // Remove only our notification listeners.
// export const removeSocketListeners = () => {
//   notificationEvents.forEach((event) => {
//     const handler = notificationHandlers[event];

//     if (handler) {
//       socket.off(event, handler);
//       delete notificationHandlers[event];
//     }
//   });
// };
