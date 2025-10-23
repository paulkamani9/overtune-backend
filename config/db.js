/**
 * Database Configuration
 * Connects to MongoDB Atlas using native MongoDB driver
 */

const { MongoClient } = require("mongodb");

let db = null;
let client = null;

/**
 * Connect to MongoDB Atlas
 * @returns {Promise<Object>} Database instance
 */
async function connectDB() {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri || uri === "PLACEHOLDER_FOR_MY_URI") {
      throw new Error("MongoDB URI not configured. Please update .env file.");
    }

    // Create MongoDB client
    client = new MongoClient(uri, {
    //   useNewUrlParser: true,
    //   useUnifiedTopology: true,
    });

    // Connect to the database
    await client.connect();

    // Get database instance (defaults to 'overtune')
    db = client.db("overtune");

    console.log("✅ MongoDB connected successfully");

    // Create text indexes for search functionality
    await createIndexes();

    return db;
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
}

/**
 * Create necessary indexes for collections
 */
async function createIndexes() {
  try {
    // Create text index on lessons for search functionality
    await db.collection("lessons").createIndex({
      subject: "text",
      location: "text",
      description: "text",
    });

    console.log("✅ Database indexes created");
  } catch (error) {
    console.log("ℹ️  Indexes may already exist");
  }
}

/**
 * Get database instance
 * @returns {Object} Database instance
 */
function getDB() {
  if (!db) {
    throw new Error("Database not initialized. Call connectDB first.");
  }
  return db;
}

/**
 * Close database connection
 */
async function closeDB() {
  if (client) {
    await client.close();
    console.log("✅ MongoDB connection closed");
  }
}

module.exports = {
  connectDB,
  getDB,
  closeDB,
};
