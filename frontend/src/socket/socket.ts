import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_SOCKET_URL, {
  autoConnect: false,
  withCredentials: true,
});

// Connection status
socket.on("connect", () => {
  console.log("Socket connected:", socket.id);
});

// Add these here
socket.on("disconnect", (reason) => {
  console.log("Socket disconnected:", reason);
});

socket.on("connect_error", (error) => {
  console.log("Socket connection error:", error.message);
});

export default socket;