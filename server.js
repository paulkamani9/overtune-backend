/**
 * OverTune Backend Server
 * Main server file for Music Lessons Marketplace
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./config/db");

// Import middleware
const logger = require("./middleware/logger");
const staticFileHandler = require("./middleware/staticFiles");

// Import routes
const authRoutes = require("./routes/auth");
const lessonsRoutes = require("./routes/lessons");
const ordersRoutes = require("./routes/orders");
const searchRoutes = require("./routes/search");

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(logger); // Log all requests
app.use(staticFileHandler); // Serve static files

// Routes
app.use("/auth", authRoutes);
app.use("/lessons", lessonsRoutes);
app.use("/orders", ordersRoutes);
app.use("/search", searchRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "🎵 Welcome to OverTune API",
    version: "1.0.0",
    endpoints: {
      auth: {
        register: "POST /auth/register",
        login: "POST /auth/login",
      },
      lessons: {
        getAll: "GET /lessons",
        update: "PUT /lessons/:id",
      },
      orders: {
        create: "POST /orders",
        getUserOrders: "GET /orders (requires auth)",
      },
      search: "GET /search?q=query",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Global error:", err);
  res.status(500).json({
    error: "Internal server error",
    message: err.message,
  });
});

// Start server
async function startServer() {
  try {
    // Connect to database
    await connectDB();

    // Start listening
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📍 API available at http://localhost:${PORT}`);
      console.log(`🎵 OverTune backend is ready!`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on("SIGINT", async () => {
  console.log("\n🛑 Shutting down gracefully...");
  const { closeDB } = require("./config/db");
  await closeDB();
  process.exit(0);
});

// Start the server
startServer();

module.exports = app;
