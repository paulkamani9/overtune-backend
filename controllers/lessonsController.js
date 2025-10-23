/**
 * Lessons Controller
 * Handles lesson-related operations
 */

const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

/**
 * Get all lessons
 * GET /lessons
 */
async function getAllLessons(req, res) {
  try {
    const db = getDB();
    const lessonsCollection = db.collection("lessons");

    // Fetch all lessons
    const lessons = await lessonsCollection.find({}).toArray();

    res.status(200).json({
      success: true,
      count: lessons.length,
      data: lessons,
    });
  } catch (error) {
    console.error("Error fetching lessons:", error);
    res.status(500).json({
      error: "Failed to fetch lessons",
      message: error.message,
    });
  }
}

/**
 * Update lesson by ID
 * PUT /lessons/:id
 */
async function updateLesson(req, res) {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Validate ObjectId
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        error: "Invalid lesson ID format",
      });
    }

    const db = getDB();
    const lessonsCollection = db.collection("lessons");

    // Remove _id from update data if present
    delete updateData._id;

    // Add updated timestamp
    updateData.updatedAt = new Date();

    // Update lesson
    const result = await lessonsCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
      { returnDocument: "after" }
    );

    if (!result.value) {
      return res.status(404).json({
        error: "Lesson not found",
        message: `No lesson found with ID: ${id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Lesson updated successfully",
      data: result.value,
    });
  } catch (error) {
    console.error("Error updating lesson:", error);
    res.status(500).json({
      error: "Failed to update lesson",
      message: error.message,
    });
  }
}

/**
 * Search lessons
 * GET /search?q=query
 */
async function searchLessons(req, res) {
  try {
    const { q } = req.query;

    if (!q || q.trim() === "") {
      return res.status(400).json({
        error: "Search query is required",
        message: "Use ?q=<search_term>",
      });
    }

    const db = getDB();
    const lessonsCollection = db.collection("lessons");

    // Perform text search using MongoDB text index
    // Also use regex for more flexible matching
    const searchRegex = new RegExp(q, "i");

    const lessons = await lessonsCollection
      .find({
        $or: [
          { subject: searchRegex },
          { location: searchRegex },
          { description: searchRegex },
        ],
      })
      .toArray();

    res.status(200).json({
      success: true,
      query: q,
      count: lessons.length,
      data: lessons,
    });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({
      error: "Search failed",
      message: error.message,
    });
  }
}

module.exports = {
  getAllLessons,
  updateLesson,
  searchLessons,
};
