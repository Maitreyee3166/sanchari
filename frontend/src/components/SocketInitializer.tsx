
import { useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";

import { useAppDispatch } from "../hooks/useRedux";
import socket from "../socket/socket";
import { registerSocketListeners } from "../socket/socketListeners";

const SocketInitializer = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    let cancelled = false;

    const initializeSocket = async () => {
      try {
        const SERVER_URL = import.meta.env.VITE_SERVER_URL;

        if (!SERVER_URL) {
          throw new Error("VITE_SERVER_URL is not configured.");
        }

        let accessToken: string | undefined =
          Cookies.get("accessToken");

        const refreshToken = Cookies.get("refreshToken");

        // 1. Restore access token after page refresh.
        if (refreshToken) {
          const response = await axios.post(
            `${SERVER_URL}/auth/refresh-token`,
            { refreshToken },
            { withCredentials: true }
          );

          const refreshedAccessToken: unknown =
            response.data?.accessToken;

          if (
            !response.data?.success ||
            typeof refreshedAccessToken !== "string" ||
            refreshedAccessToken.trim() === ""
          ) {
            throw new Error("Unable to restore authentication.");
          }

          // 2. Save refreshed access token.
          Cookies.set("accessToken", refreshedAccessToken, {
            expires: 15 / (24 * 60),
            secure: window.location.protocol === "https:",
            sameSite: "strict",
          });

          accessToken = refreshedAccessToken;
        }

        // 3. Check authentication.
        if (cancelled || !accessToken) {
          return;
        }

        // 4. Pass token to Socket.IO.
        socket.auth = {
          token: accessToken,
        };

        // 5. Register notification listeners.
        registerSocketListeners(dispatch);

        // 6. Connect authenticated socket.
        if (!socket.connected) {
          socket.connect();
        }

        console.log("Socket initialization completed.");

      } catch (error) {
        console.error("Socket initialization failed:", error);
      }
    };

    void initializeSocket();

    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  return null;
};

export default SocketInitializer;
