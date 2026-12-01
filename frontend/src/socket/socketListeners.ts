import { addNotification } from "../store/slice/notification.slice";
import { socket } from "./socket";

const notificationEvents = [
  "rideRequestReceived",
  "rideRequestSent", 
  "newPassengerJoinedRequest",
  "rideRequestAccepted",
  "rideRequestRejected",
  "rideRequestCancelled",
] as const;

type NotificationDispatch = (
  action: ReturnType<typeof addNotification>
) => unknown;

export const registerSocketListeners = (
  dispatch: NotificationDispatch
) => {
  removeSocketListeners();

  socket.on("connect", () => {
  console.log("Socket connected:", socket.connected);
  console.log("Socket ID:", socket.id);
});

socket.on("connect_error", (error) => {
  console.error("Socket connection error:", error.message);
});

  console.log("Socket connected:", socket.connected);
  console.log("Socket ID:", socket.id);

  // notificationEvents.forEach((event) => {
  //   socket.on(event, (data) => {
  //     dispatch(
  //       addNotification({
  //         id: data.id || `${event}-${Date.now()}`,
  //         title: data.title || "Ride notification",
  //         message: data.message || "You have a new notification",
  //         type: event,
  //         rideRequestId: data.rideRequestId,
  //         driverId: data.driverId,
  //         passengerId: data.passengerId,
  //         rideId: data.rideId,
  //         createdAt: new Date().toISOString(),
  //         read: false,
  //       })
  //     );
  //   });
  // });

  notificationEvents.forEach((event) => {
  socket.on(event, (data) => {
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
        createdAt: new Date().toISOString(),
        read: false,
      })
    );
  });
});
};


export const removeSocketListeners = () => {
  notificationEvents.forEach((event) => {
    socket.off(event);
  });
};