/**
 * Orders Routes
 * Routes for order operations
 */

const express = require("express");
const router = express.Router();
const {
  createOrder,
  getUserOrders,
} = require("../controllers/ordersController");
const authMiddleware = require("../middleware/auth");

// POST /orders - Create new order
router.post("/", createOrder);

// GET /orders - Get user's orders (protected route)
router.get("/", authMiddleware, getUserOrders);

module.exports = router;
