/**
 * Orders Routes
 * Routes for order operations
 */

const express = require("express");
const router = express.Router();
const {
  createOrder,
  getAllOrders,
} = require("../controllers/ordersController");

// POST /orders - Create new order
router.post("/", createOrder);

// GET /orders - Get all orders
router.get("/", getAllOrders);

module.exports = router;
