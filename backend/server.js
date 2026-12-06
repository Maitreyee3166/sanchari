// require("dotenv").config();

// const app = require("./app/utils/app.js");

// const connectDB = require("./app/config/db.js");

// const PORT = process.env.PORT || 6899;

// const startServer = async () => {
//   await connectDB();

//   app.listen(PORT, () => {
//     console.log("Server Started Successfully");
//     console.log(`API: http://localhost:${PORT}`);
//     console.log(`Swagger: http://localhost:${PORT}/api-docs`);
//   });
// };

// startServer();






require("dotenv").config();

const http = require("http");
const app = require("./app/utils/app.js");
const connectDB = require("./app/config/db.js");
const { Server } = require("socket.io");
const socketAuth = require("./app/middleware/socketAuth");

const PORT = process.env.PORT || 6899;

const server = http.createServer(app);

const razorpay = require("./app/config/razorpay.js");

async function testRazorpay() {
  try {
    const result = await razorpay.orders.all({
      count: 1,
    });

    console.log("Razorpay API Connected Successfully!");
  } catch (error) {
    console.error("Razorpay Connection Failed:", error.message);
  }
}

testRazorpay();

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// Make Socket.IO accessible inside controllers
app.set("io", io);

// Authenticate every socket connection
io.use(socketAuth);

// io.on("connection", (socket) => {
//   console.log("Socket connected:", socket.user.id);

//   // Join the user's personal room
//   socket.join(`user:${socket.user.id}`);

//   socket.on("disconnect", () => {
//     console.log("Socket disconnected:", socket.user.id);
//   });
// });

// io.on("connection", (socket) => {
//   console.log("Socket connected:", socket.user.id);

//   const room = `user:${socket.user.id}`;

//   socket.join(room);

//   console.log("Joined room:", room);
//   console.log("Socket rooms:", [...socket.rooms]);

//   socket.on("disconnect", () => {
//     console.log("Socket disconnected:", socket.user.id);
//   });
// });

// io.on("connection", (socket) => {
//   console.log("Socket connected:", socket.user.id);
//   console.log("User role:", socket.user.role);

//   const room = `user:${socket.user.id}`;

//   socket.join(room);

//   console.log("Joined room:", room);

//   socket.on("disconnect", () => {
//     console.log("Socket disconnected:", socket.user.id);
//   });
// });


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

const startServer = async () => {
  try {
    await connectDB();

    server.listen(PORT, () => {
      console.log("Server Started Successfully");
      console.log(`API: http://localhost:${PORT}`);
      console.log(`Swagger: http://localhost:${PORT}/api-docs`);
      console.log("Socket.IO is ready");
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
