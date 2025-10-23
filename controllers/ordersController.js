/**
 * Orders Controller
 * Handles order creation and management
 */

const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

/**
 * Create a new order
 * POST /orders
 */
async function createOrder(req, res) {
  try {
    const { name, phone, lessons } = req.body;

    // Validation
    if (
      !name ||
      !phone ||
      !lessons ||
      !Array.isArray(lessons) ||
      lessons.length === 0
    ) {
      return res.status(400).json({
        error: "Missing required fields",
        required: {
          name: "string (letters only)",
          phone: "string (numbers only)",
          lessons: "array of lesson objects with id and quantity",
        },
      });
    }

    // Validate name (letters only)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
      return res.status(400).json({
        error: "Invalid name format",
        message: "Name must contain only letters and spaces",
      });
    }

    // Validate phone (numbers only)
    const phoneRegex = /^[0-9]+$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        error: "Invalid phone format",
        message: "Phone must contain only numbers",
      });
    }

    const db = getDB();
    const ordersCollection = db.collection("orders");
    const lessonsCollection = db.collection("lessons");

    // Validate lessons and check availability
    const lessonDetails = [];

    for (const lessonItem of lessons) {
      if (!lessonItem.id || !lessonItem.quantity) {
        return res.status(400).json({
          error: "Invalid lesson format",
          message: "Each lesson must have id and quantity",
        });
      }

      // Validate lesson ID
      if (!ObjectId.isValid(lessonItem.id)) {
        return res.status(400).json({
          error: "Invalid lesson ID",
          lessonId: lessonItem.id,
        });
      }

      // Fetch lesson from database
      const lesson = await lessonsCollection.findOne({
        _id: new ObjectId(lessonItem.id),
      });

      if (!lesson) {
        return res.status(404).json({
          error: "Lesson not found",
          lessonId: lessonItem.id,
        });
      }

      // Check if enough spaces available
      if (lesson.spaces < lessonItem.quantity) {
        return res.status(400).json({
          error: "Insufficient spaces",
          message: `Only ${lesson.spaces} spaces available for ${lesson.subject}`,
          lessonId: lessonItem.id,
        });
      }

      lessonDetails.push({
        lessonId: lesson._id,
        subject: lesson.subject,
        price: lesson.price,
        quantity: lessonItem.quantity,
      });
    }

    // Create order object
    const newOrder = {
      userId: req.user ? req.user.userId : null, // Optional: from auth middleware
      customerName: name,
      customerPhone: phone,
      lessons: lessonDetails,
      totalAmount: lessonDetails.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
      status: "confirmed",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Insert order
    const orderResult = await ordersCollection.insertOne(newOrder);

    // Update lesson spaces
    for (const lessonItem of lessons) {
      await lessonsCollection.updateOne(
        { _id: new ObjectId(lessonItem.id) },
        {
          $inc: { spaces: -lessonItem.quantity },
          $set: { updatedAt: new Date() },
        }
      );
    }

    res.status(201).json({
      success: true,
      message: "🎶 Your booking is confirmed!",
      order: {
        id: orderResult.insertedId,
        ...newOrder,
      },
    });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({
      error: "Failed to create order",
      message: error.message,
    });
  }
}

/**
 * Get all orders for authenticated user
 * GET /orders
 */
async function getUserOrders(req, res) {
  try {
    const userId = req.user.userId;

    const db = getDB();
    const ordersCollection = db.collection("orders");

    // Fetch user's orders
    const orders = await ordersCollection
      .find({
        userId: new ObjectId(userId),
      })
      .sort({ createdAt: -1 })
      .toArray();

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({
      error: "Failed to fetch orders",
      message: error.message,
    });
  }
}

module.exports = {
  createOrder,
  getUserOrders,
};
