/**
 * Authentication Middleware
 * Protects routes by verifying JWT tokens
 */

const jwt = require("jsonwebtoken");

/**
 * Verify JWT token and attach user to request
 */
function authMiddleware(req, res, next) {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        error: "No token provided",
        message: "Authorization header is required",
      });
    }

    // Extract token (format: "Bearer TOKEN")
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        error: "Invalid token format",
        message: "Use format: Bearer <token>",
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request
    req.user = decoded;

    // Continue to next middleware/route
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        error: "Invalid token",
        message: error.message,
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        error: "Token expired",
        message: "Please login again",
      });
    }

    return res.status(500).json({
      error: "Authentication error",
      message: error.message,
    });
  }
}

module.exports = authMiddleware;
