/**
 * Lessons Routes
 * Routes for lesson operations
 */

const express = require("express");
const router = express.Router();
const {
  getAllLessons,
  updateLesson,
  searchLessons,
} = require("../controllers/lessonsController");

// GET /lessons - Get all lessons
router.get("/", getAllLessons);

// PUT /lessons/:id - Update lesson by ID
router.put("/:id", updateLesson);

module.exports = router;
