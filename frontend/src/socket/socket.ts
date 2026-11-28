import { io } from "socket.io-client";
import Cookie from "js-cookie";

export const socket = io("http://localhost:6899", {
  autoConnect: false,
  auth: (callback) => {
    callback({
      token: Cookie.get("accessToken"),
    });
  },
});