/**
 * Search Routes
 * Routes for search functionality
 */

const express = require("express");
const router = express.Router();
const { searchLessons } = require("../controllers/lessonsController");

// GET /search?q=query - Search lessons
router.get("/", searchLessons);

module.exports = router;
