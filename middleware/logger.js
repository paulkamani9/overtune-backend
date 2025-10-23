/**
 * Request Logger Middleware
 * Logs all incoming requests with method, URL, and timestamp
 */

function logger(req, res, next) {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl || req.url;

  console.log(`[${timestamp}] ${method} ${url}`);

  // Continue to next middleware
  next();
}

module.exports = logger;
