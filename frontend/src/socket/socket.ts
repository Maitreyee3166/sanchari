// import { io } from "socket.io-client";
// import Cookie from "js-cookie";

// export const socket = io("http://localhost:3007", {
//   autoConnect: false,
//   auth: (callback) => {
//     callback({
//       token: Cookie.get("accessToken"),
//     });
//   },
// });


import { io } from "socket.io-client";

const socket = io("http://localhost:3007", {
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