
// require("dotenv").config();

// const http = require("http");
// const app = require("./app/utils/app.js");
// const connectDB = require("./app/config/db.js");

// const { Server } = require("socket.io");
// const socketAuth = require("./app/middleware/socketAuth");

// const razorpay = require("./app/config/razorpay.js");

// // Render provides PORT automatically.
// // Locally, use port 6899.
// const PORT = process.env.PORT || 6899;

// // Allow local frontend and deployed frontend.
// const configuredOrigins = (process.env.FRONTEND_URL || "")
//   .split(",")
//   .map((origin) => origin.trim().replace(/\/+$/, ""))
//   .filter(Boolean);

// const allowedOrigins = [
//   "http://localhost:5173",
//   "http://localhost:5174",
//   "http://localhost:3000",

//   ...(process.env.FRONTEND_URL || "")
//     .split(",")
//     .map((url) => url.trim().replace(/\/+$/, ""))
//     .filter(Boolean),
// ];

// app.use(
//   cors({
//     origin: allowedOrigins,
//     credentials: true,
//     methods: [
//       "GET",
//       "POST",
//       "PUT",
//       "PATCH",
//       "DELETE",
//       "OPTIONS",
//     ],
//   })
// );

// // Create HTTP server.
// const server = http.createServer(app);

// // Attach Socket.IO to the same HTTP server.
// const io = new Server(server, {
//   cors: {
//     origin: allowedOrigins,
//     methods: ["GET", "POST"],
//     credentials: true,
//   },
// });

// // Make Socket.IO accessible inside controllers.
// app.set("io", io);

// // Authenticate every socket connection.
// io.use(socketAuth);

// // Socket connection.
// io.on("connection", (socket) => {
//   console.log("Socket connected:", socket.user.id);

//   const room = `user:${socket.user.id}`;

//   socket.join(room);

//   console.log("Joined room:", room);

//   socket.on("disconnect", () => {
//     console.log("Socket disconnected:", socket.user.id);
//   });
// });

// // Razorpay connection check.
// async function testRazorpay() {
//   try {
//     await razorpay.orders.all({
//       count: 1,
//     });

//     console.log("Razorpay API Connected Successfully!");
//   } catch (error) {
//     console.error(
//       "Razorpay Connection Failed:",
//       error.message
//     );
//   }
// }

// // Start server.
// const startServer = async () => {
//   try {
//     // Connect MongoDB first.
//     await connectDB();

//     console.log("MongoDB Connected Successfully!");

//     // Listen on Render's assigned port.
//     server.listen(PORT, "0.0.0.0", () => {
//       console.log("Server Started Successfully");

//       console.log(`Server Port: ${PORT}`);

//       console.log("Socket.IO is ready");

//       console.log("Swagger documentation is available");

//       console.log("Allowed frontend origins:", allowedOrigins);

//       // Check Razorpay after server starts.
//       void testRazorpay();
//     });
//   } catch (error) {
//     console.error("Server startup failed:", error);

//     process.exit(1);
//   }
// };

// startServer();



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

// Allow local frontend and deployed frontend.
const configuredOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const allowedOrigins = [
  ...new Set([
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
    ...configuredOrigins,
  ]),
];

// Create HTTP server.
const server = http.createServer(app);

// Attach Socket.IO to the same HTTP server.
const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    credentials: true,
  },
});


// Make Socket.IO accessible inside controllers.
app.set("io", io);

// Authenticate every socket connection.
io.use(socketAuth);

// Socket connection.
io.on("connection", (socket) => {
  console.log("Socket connected:", socket.user.id);

  const room = `user:${socket.user.id}`;

  socket.join(room);

  console.log("Joined room:", room);
  console.log("All rooms:", [...socket.rooms]);

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.user.id);
  });
});

// Razorpay connection check.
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

// Start server.
const startServer = async () => {
  try {
    // Connect MongoDB first.
    await connectDB();

    console.log("MongoDB Connected Successfully!");

    // Listen on Render's assigned port.
    server.listen(PORT, "0.0.0.0", () => {
      console.log("Server Started Successfully");
      console.log(`Server Port: ${PORT}`);
      console.log("Socket.IO is ready");
      console.log("Swagger documentation is available");
      console.log("Allowed frontend origins:", allowedOrigins);

      // Check Razorpay after server starts.
      void testRazorpay();
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
