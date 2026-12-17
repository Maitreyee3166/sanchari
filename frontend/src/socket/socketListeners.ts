import type { Dispatch, UnknownAction } from "redux";

import {
  receiveMessage,
  updateMessagesRead,
} from "../store/slice/chat.slice";

import { addNotification } from "../store/slice/notification.slice";

import type {
  Message,
  MessageReadPayload,
} from "../types/interface/chat/chat.interface";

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

// Allow notification actions and chat actions.
type NotificationDispatch = Dispatch<UnknownAction>;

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

// Store exact notification handlers.
const notificationHandlers: Partial<
  Record<
    NotificationEvent,
    (data: SocketNotificationData) => void
  >
> = {};

// Store exact chat handlers.
let chatMessageHandler: ((message: Message) => void) | null = null;

let chatReadHandler:
  | ((data: MessageReadPayload) => void)
  | null = null;

// Register all Socket.IO listeners.
export const registerSocketListeners = (
  dispatch: NotificationDispatch
) => {
  // Remove previously registered listeners first.
  removeSocketListeners();

  // ==========================================
  // RIDE NOTIFICATION LISTENERS
  // ==========================================

  notificationEvents.forEach((event) => {
    const handler = (data: SocketNotificationData = {}) => {
      console.log("SOCKET EVENT RECEIVED:", event);
      console.log("Notification data:", data);

      let title = data.title || "Ride Notification";

      let message =
        data.message || "You have a new notification";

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

    notificationHandlers[event] = handler;

    socket.on(event, handler);
  });

  // ==========================================
  // REAL-TIME CHAT MESSAGE LISTENER
  // ==========================================

  const handleNewMessage = (message: Message) => {
    console.log("NEW CHAT MESSAGE:", message);

    dispatch(receiveMessage(message));
  };

  chatMessageHandler = handleNewMessage;

  socket.on("newMessage", handleNewMessage);

  // ==========================================
  // CHAT MESSAGE READ RECEIPT LISTENER
  // ==========================================

  const handleMessageRead = (data: MessageReadPayload) => {
    console.log("CHAT MESSAGE READ:", data);

    dispatch(updateMessagesRead(data));
  };

  chatReadHandler = handleMessageRead;

  socket.on("messageRead", handleMessageRead);

  // ==========================================
  // CONNECT SOCKET
  // ==========================================

  if (!socket.connected) {
    socket.connect();
  }

  console.log("Socket notification and chat listeners registered.");
};

// Remove only listeners registered by this file.
export const removeSocketListeners = () => {
  // Remove ride notification listeners.
  notificationEvents.forEach((event) => {
    const handler = notificationHandlers[event];

    if (handler) {
      socket.off(event, handler);

      delete notificationHandlers[event];
    }
  });

  // Remove chat message listener.
  if (chatMessageHandler) {
    socket.off("newMessage", chatMessageHandler);
    chatMessageHandler = null;
  }

  // Remove chat read receipt listener.
  if (chatReadHandler) {
    socket.off("messageRead", chatReadHandler);
    chatReadHandler = null;
  }

  console.log("Socket notification and chat listeners removed.");
};
