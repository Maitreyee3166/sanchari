// // require("dotenv").config();

// console.log(" app.js LOADED");

// const express = require("express");
// const cors = require("cors");
// const cookieParser = require("cookie-parser");

// const swaggerJsDoc = require("swagger-jsdoc");
// const swaggerUi = require("swagger-ui-express");
// const SwaggerOptions = require("../../swagger.json");

// const routes = require("../routes");

// const swaggerDocument = swaggerJsDoc({
//   definition: SwaggerOptions,
//   apis: ["app.js", "./app/routes/**/*.js"],
//   // apis: ["./app/routes/*.js"],
// });


// const app = express();

// app.use(
//   cors({
//     origin: [
//       "http://localhost:5173",
//       "http://localhost:5174",
//       "http://localhost:3000",
//       "http://localhost:3001",
//       "http://localhost:6899",
//       "https://sanchari-frontend-kappa.vercel.app"
//     ],
//     credentials: true,
//   }),
// );

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());

// app.use((req, res, next) => {
//   console.log("REQUEST RECEIVED:", req.method, req.originalUrl);
//   next();
// });


// app.get("/", (req, res) => {
//    console.log("ROOT ROUTE HIT");

//   res.status(200).json({
//     success: true,
//     message: "Role Based Authentication System API is running",
//   });
// });



// app.use(
//   "/api-docs",
//   swaggerUi.serve,
//   swaggerUi.setup(swaggerDocument, {
//     explorer: true,
//     swaggerOptions: {
//       persistAuthorization: true,
//     },
//   }),
// );
// app.use("/", routes);
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: "Route not found",
//   });
// });

// app.use((error, req, res, next) => {
//   console.log(`Unhandled server error: ${error.message}`);

//   return res.status(500).json({
//     success: false,
//     message: "Internal server error",
//   });
// });

// module.exports = app;




console.log("app.js LOADED");

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
const SwaggerOptions = require("../../swagger.json");

const routes = require("../routes");

// -----------------------------------
// SWAGGER CONFIGURATION
// -----------------------------------

const swaggerDocument = swaggerJsDoc({
  definition: SwaggerOptions,
  apis: ["app.js", "./app/routes/**/*.js"],
});

const app = express();

// -----------------------------------
// CORS CONFIGURATION
// -----------------------------------

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:6899",
  "https://sanchari-frontend-kappa.vercel.app",
];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.error("CORS blocked origin:", origin);

    return callback(new Error("Not allowed by CORS"));
  },

  credentials: true,

  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS",
  ],
};

app.use(cors(corsOptions));

// -----------------------------------
// GENERAL MIDDLEWARE
// -----------------------------------

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use((req, res, next) => {
  console.log("REQUEST RECEIVED:", req.method, req.originalUrl);
  next();
});

// -----------------------------------
// ROOT HEALTH CHECK
// -----------------------------------

app.get("/", (req, res) => {
  console.log("ROOT ROUTE HIT");

  res.status(200).json({
    success: true,
    message: "Role Based Authentication System API is running",
  });
});

// -----------------------------------
// NOMINATIM GEOCODING CONFIGURATION
// -----------------------------------

const geocodeCache = new Map();

const CACHE_DURATION = 24 * 60 * 60 * 1000;

let lastNominatimRequestAt = 0;

// Serialize Nominatim requests.
let nominatimQueue = Promise.resolve();

// -----------------------------------
// NOMINATIM REQUEST QUEUE
// -----------------------------------

const requestNominatim = (url) => {
  const request = nominatimQueue.then(async () => {
    const elapsed = Date.now() - lastNominatimRequestAt;

    // Allow at most one request per second.
    const wait = Math.max(0, 1100 - elapsed);

    if (wait > 0) {
      await new Promise((resolve) => {
        setTimeout(resolve, wait);
      });
    }

    lastNominatimRequestAt = Date.now();

    const response = await fetch(url, {
      method: "GET",

      headers: {
        Accept: "application/json",

        "User-Agent":
          "SanchariRideApp/1.0 (https://sanchari-frontend-kappa.vercel.app)",
      },
    });

    if (!response.ok) {
      throw new Error(
        `Nominatim request failed: ${response.status}`
      );
    }

    return response.json();
  });

  // Keep the queue running after a failed request.
  nominatimQueue = request.then(
    () => undefined,
    () => undefined
  );

  return request;
};

// -----------------------------------
// GEOCODING SEARCH ROUTE
// -----------------------------------

app.get("/api/geocode/search", async (req, res) => {
  try {
    const query = req.query.q;

    // Validate search query.
    if (
      typeof query !== "string" ||
      query.trim().length < 2 ||
      query.trim().length > 200
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid location.",
      });
    }

    const normalizedQuery = query.trim();

    const cacheKey = normalizedQuery.toLowerCase();

    // Check cache first.
    const cached = geocodeCache.get(cacheKey);

    if (
      cached &&
      cached.expiresAt > Date.now()
    ) {
      console.log("Geocoding cache hit:", normalizedQuery);

      return res.status(200).json(cached.data);
    }

    // Remove expired cache entry.
    if (cached) {
      geocodeCache.delete(cacheKey);
    }

    // Construct Nominatim URL.
    const url = new URL(
      "https://nominatim.openstreetmap.org/search"
    );

    url.searchParams.set("q", normalizedQuery);
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("limit", "1");
    url.searchParams.set("countrycodes", "in");

    console.log("Nominatim search:", normalizedQuery);

    // Call Nominatim through backend.
    const results = await requestNominatim(
      url.toString()
    );

    // Cache successful results, including empty results.
    geocodeCache.set(cacheKey, {
      data: results,
      expiresAt: Date.now() + CACHE_DURATION,
    });

    return res.status(200).json(results);

  } catch (error) {
    console.error("Geocoding error:", error.message);

    return res.status(502).json({
      success: false,
      message: "Unable to find location. Please try again.",
    });
  }
});

// -----------------------------------
// SWAGGER DOCUMENTATION
// -----------------------------------

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument, {
    explorer: true,
    swaggerOptions: {
      persistAuthorization: true,
    },
  })
);

// -----------------------------------
// ALL EXISTING API ROUTES
// -----------------------------------

app.use("/", routes);

// -----------------------------------
// 404 HANDLER
// -----------------------------------

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// -----------------------------------
// GLOBAL ERROR HANDLER
// -----------------------------------

app.use((error, req, res, next) => {
  console.error(
    `Unhandled server error: ${error.message}`
  );

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// -----------------------------------
// EXPORT APP
// -----------------------------------

module.exports = app;
