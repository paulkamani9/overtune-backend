/**
 * Database Seed Script
 * Run this to populate your MongoDB database with sample lesson data
 *
 * Usage: node scripts/seedDatabase.js
 */

require("dotenv").config();
const { MongoClient } = require("mongodb");
const sampleLessons = require("../models/sampleData");

async function seedDatabase() {
  let client;

  try {
    console.log("🌱 Starting database seeding...\n");

    // Check if MongoDB URI is configured
    const uri = process.env.MONGODB_URI;
    if (!uri || uri === "PLACEHOLDER_FOR_MY_URI") {
      console.error("❌ Error: MongoDB URI not configured!");
      console.log("Please update the MONGODB_URI in your .env file\n");
      process.exit(1);
    }

    // Connect to MongoDB
    console.log("📡 Connecting to MongoDB...");
    client = new MongoClient(uri);
    await client.connect();
    console.log("✅ Connected to MongoDB\n");

    // Get database
    const db = client.db("overtune");
    const lessonsCollection = db.collection("lessons");

    // Check if lessons already exist
    const existingCount = await lessonsCollection.countDocuments();

    if (existingCount > 0) {
      console.log(`⚠️  Database already contains ${existingCount} lesson(s)`);
      console.log("Do you want to:");
      console.log("  1. Skip seeding (keep existing data)");
      console.log("  2. Clear and reseed (will delete all existing lessons)\n");
      console.log(
        "To clear and reseed, run: node scripts/seedDatabase.js --force\n"
      );

      if (!process.argv.includes("--force")) {
        console.log("Skipping seeding. Use --force flag to override.");
        process.exit(0);
      }

      console.log("🗑️  Clearing existing lessons...");
      await lessonsCollection.deleteMany({});
      console.log("✅ Cleared\n");
    }

    // Insert sample lessons
    console.log(`📚 Inserting ${sampleLessons.length} sample lessons...`);
    const result = await lessonsCollection.insertMany(sampleLessons);
    console.log(`✅ Successfully inserted ${result.insertedCount} lessons\n`);

    // Display inserted lessons
    console.log("📋 Inserted Lessons:");
    console.log("─".repeat(60));
    sampleLessons.forEach((lesson, index) => {
      console.log(`${index + 1}. ${lesson.subject}`);
      console.log(`   Location: ${lesson.location}`);
      console.log(
        `   Date: ${lesson.date.toLocaleDateString("en-GB", {
          weekday: "short",
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })}`
      );
      console.log(`   Price: £${lesson.price.toFixed(2)}`);
      console.log(`   Spaces: ${lesson.spaces}`);
      console.log("");
    });

    console.log("─".repeat(60));
    console.log("✅ Database seeding completed successfully!");
    console.log("\n🚀 You can now start your server with: npm run dev\n");
  } catch (error) {
    console.error("❌ Seeding error:", error.message);
    process.exit(1);
  } finally {
    if (client) {
      await client.close();
      console.log("📡 MongoDB connection closed");
    }
  }
}

// Run the seed function
seedDatabase();
