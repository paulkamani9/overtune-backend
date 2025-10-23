/**
 * Static File Middleware
 * Serves lesson images from /public/images directory
 * Returns 404 if file not found
 */

const path = require("path");
const fs = require("fs");

function staticFileHandler(req, res, next) {
  // Only handle requests to /images/*
  if (!req.url.startsWith("/images/")) {
    return next();
  }

  // Build file path
  const filePath = path.join(__dirname, "..", "public", req.url);

  // Check if file exists
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      // File not found
      return res.status(404).json({
        error: "Image not found",
        path: req.url,
      });
    }

    // Serve the file
    res.sendFile(filePath);
  });
}

module.exports = staticFileHandler;
