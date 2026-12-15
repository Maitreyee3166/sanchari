
// import { addNotification } from "../store/slice/notification.slice";
// import socket from "./socket";

// const notificationEvents = [
//   "rideRequestReceived",
//   "rideRequestSent",
//   "newPassengerJoinedRequest",
//   "rideRequestAccepted",
//   "rideRequestRejected",
//   "rideRequestCancelled",
//   "rideCompleted"
// ] as const;

// type NotificationDispatch = (
//   action: ReturnType<typeof addNotification>
// ) => unknown;

// export const registerSocketListeners = (
//   dispatch: NotificationDispatch
// ) => {
//   removeSocketListeners();

//   socket.on("connect", () => {
//     console.log("Socket connected:", socket.connected);
//     console.log("Socket ID:", socket.id);
//   });

//   socket.on("connect_error", (error) => {
//     console.error("Socket connection error:", error.message);
//   });

//   notificationEvents.forEach((event) => {
//     socket.on(event, (data) => {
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
//     });
//   });

//   if (!socket.connected) {
//     socket.connect();
//   }
// };

// export const removeSocketListeners = () => {
//   notificationEvents.forEach((event) => {
//     socket.off(event);
//   });

//   socket.off("connect");
//   socket.off("connect_error");
// };




import { addNotification } from "../store/slice/notification.slice";
import socket from "./socket";

const notificationEvents = [
  "rideRequestReceived",
  "rideRequestSent",
  "newPassengerJoinedRequest",
  "rideRequestAccepted",
  "rideRequestRejected",
  "rideRequestCancelled",
  "rideCompleted",
] as const;

type NotificationEvent = (typeof notificationEvents)[number];

type NotificationDispatch = (
  action: ReturnType<typeof addNotification>
) => unknown;

interface SocketNotificationData {
  id?: string;
  title?: string;
  message?: string;
  rideRequestId?: string;
  driverId?: string;
  passengerId?: string;
  rideId?: string;
  createdAt?: string;
}

// Store only our notification handlers.
const notificationHandlers: Partial<
  Record<
    NotificationEvent,
    (data: SocketNotificationData) => void
  >
> = {};

// Register notification listeners.
export const registerSocketListeners = (
  dispatch: NotificationDispatch
) => {
  // Remove previous notification handlers only.
  removeSocketListeners();

  notificationEvents.forEach((event) => {
    const handler = (data: SocketNotificationData) => {
      console.log("🔔 EVENT RECEIVED:", event);
      console.log("Notification data:", data);

      dispatch(
        addNotification({
          id: data.id || `${event}-${Date.now()}`,
          title: data.title || "Ride notification",
          message: data.message || "You have a new notification",
          type: event,
          rideRequestId: data.rideRequestId,
          driverId: data.driverId,
          passengerId: data.passengerId,
          rideId: data.rideId,
          createdAt: data.createdAt || new Date().toISOString(),
          read: false,
        })
      );
    };

    notificationHandlers[event] = handler;

    socket.on(event, handler);
  });
};

// Remove only our notification listeners.
export const removeSocketListeners = () => {
  notificationEvents.forEach((event) => {
    const handler = notificationHandlers[event];

    if (handler) {
      socket.off(event, handler);
      delete notificationHandlers[event];
    }
  });
};
