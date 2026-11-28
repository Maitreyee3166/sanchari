import { addNotification } from "../store/slice/notification.slice";
import { socket } from "./socket";

const notificationEvents = [
  "rideRequestReceived",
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
  // Prevent duplicate listeners
  removeSocketListeners();

  notificationEvents.forEach((event) => {
    socket.on(event, (data) => {
      dispatch(
        addNotification({
          id: data.id || `${event}-${Date.now()}`,
          title: data.title || "Ride notification",
          message: data.message || "You have a new notification",
          type: event,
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