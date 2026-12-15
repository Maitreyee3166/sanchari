
const jwt = require("jsonwebtoken");

const socketAuth = (socket, next) => {
  try {
    // Read token from Socket.IO handshake.
    const token = socket.handshake.auth?.token;

    if (!token) {
      console.warn("Socket authentication: Token missing");
      return next(new Error("Authentication token required"));
    }

    // Check JWT secret configuration.
    if (!process.env.ACCESS_TOKEN) {
      console.error("ACCESS_TOKEN is missing from environment variables");
      return next(new Error("Socket authentication not configured"));
    }

    // Verify access token.
    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN
    );

    // Ensure user ID exists.
    if (!decoded || typeof decoded === "string" || !decoded.id) {
      return next(new Error("Invalid authentication payload"));
    }

    // Attach authenticated user to socket.
    socket.user = decoded;

    console.log("Socket authenticated:", decoded.id);

    return next();

  } catch (error) {
    console.error("Socket authentication failed:", error.message);

    return next(new Error("Invalid or expired token"));
  }
};

module.exports = socketAuth;
