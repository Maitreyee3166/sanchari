require("dotenv").config();

const http = require("http");
const app = require("./app/utils/app.js");
const connectDB = require("./app/config/db.js");

const { Server } = require("socket.io");
const socketAuth = require("./app/middleware/socketAuth");

const razorpay = require("./app/config/razorpay.js");


// Render provides PORT automatically.
// Locally, use port 6899.
const PORT = process.env.PORT || 6899;


const configuredOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const allowedOrigins = [
  ...new Set([
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
    "http://localhost:3001",
    ...configuredOrigins,
  ]),
];

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    credentials: true,
  },

  // Keep default Engine.IO transports enabled.
  // The frontend can select WebSocket-only transport.
});

// Make Socket.IO accessible inside controllers.
app.set("io", io);

io.engine.on("connection_error", (err) => {
  console.error("Socket.IO connection error:", {
    code: err.code,
    message: err.message,
    origin: err.req?.headers?.origin,
    url: err.req?.url,
  });
});


io.use(socketAuth);


io.on("connection", (socket) => {
  console.log("Socket connected:", socket.user.id);

  // Create user-specific room.
  const room = `user:${socket.user.id}`;

  socket.join(room);

  console.log("Joined room:", room);
  console.log("All rooms:", [...socket.rooms]);

  socket.on("disconnect", (reason) => {
    console.log(
      "Socket disconnected:",
      socket.user.id,
      "Reason:",
      reason
    );
  });
});


async function testRazorpay() {
  try {
    await razorpay.orders.all({
      count: 1,
    });

    console.log("Razorpay API Connected Successfully!");
  } catch (error) {
    console.error(
      "Razorpay Connection Failed:",
      error.message
    );
  }
}

const startServer = async () => {
  try {
    // 1. Connect MongoDB.
    await connectDB();

    console.log("MongoDB Connected Successfully!");

    // 2. Start HTTP server.
    server.listen(PORT, "0.0.0.0", () => {
    
      console.log("Socket.IO is ready");
      
      // 3. Check Razorpay after server starts.
      void testRazorpay();
    });

    // Handle HTTP server errors.
    server.on("error", (error) => {
      console.error("HTTP Server Error:", error);
    });

  } catch (error) {
    console.error("Server startup failed:", error);

    process.exit(1);
  }
};

startServer();
