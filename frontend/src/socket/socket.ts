
import { io } from "socket.io-client";
import Cookies from "js-cookie";

// Validate Socket.IO URL.
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;

if (!SOCKET_URL) {
  throw new Error("VITE_SOCKET_URL is not configured.");
}

const socket = io(SOCKET_URL, {
  // Connect only after successful authentication.
  autoConnect: false,

  // Use WebSocket directly.
  transports: ["websocket"],

  withCredentials: true,

  // Read the latest access token whenever connecting.
  auth: (callback) => {
    const token = Cookies.get("accessToken");

    callback({
      token,
    });
  },

  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  timeout: 20000,
});

// Connection status.
socket.on("connect", () => {
  console.log("Socket connected:", socket.id);
  console.log("Transport:", socket.io.engine.transport.name);
});

// Disconnection.
socket.on("disconnect", (reason) => {
  console.log("Socket disconnected:", reason);
});

// Connection errors.
socket.on("connect_error", (error) => {
  console.error("Socket connection error:", error.message);
});

export default socket;
