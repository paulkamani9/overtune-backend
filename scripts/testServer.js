/**
 * Quick Test Script
 * Tests if the server is running and responsive
 *
 * Usage:
 * 1. Start server in another terminal: npm run dev
 * 2. Run this script: node scripts/testServer.js
 */

const http = require("http");

const baseUrl = "http://localhost:5000";

function testEndpoint(path, method = "GET") {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "localhost",
      port: 5000,
      path: path,
      method: method,
    };

    const req = http.request(options, (res) => {
      let data = "";

      res.on("data", (chunk) => {
        data += chunk;
      });

      res.on("end", () => {
        resolve({
          status: res.statusCode,
          data: data,
        });
      });
    });

    req.on("error", (error) => {
      reject(error);
    });

    req.end();
  });
}

async function runTests() {
  console.log("🧪 Testing OverTune Backend...\n");
  console.log("─".repeat(60));

  try {
    // Test 1: Root endpoint
    console.log("Test 1: GET / (Root endpoint)");
    const rootTest = await testEndpoint("/");
    if (rootTest.status === 200) {
      console.log("✅ PASSED - Server is running");
      const response = JSON.parse(rootTest.data);
      console.log(`   Message: ${response.message}`);
    } else {
      console.log(`❌ FAILED - Status: ${rootTest.status}`);
    }
    console.log("");

    // Test 2: Lessons endpoint
    console.log("Test 2: GET /lessons");
    const lessonsTest = await testEndpoint("/lessons");
    if (lessonsTest.status === 200) {
      const response = JSON.parse(lessonsTest.data);
      console.log("✅ PASSED - Lessons endpoint working");
      console.log(`   Lessons found: ${response.count || 0}`);
    } else {
      console.log(`❌ FAILED - Status: ${lessonsTest.status}`);
    }
    console.log("");

    // Test 3: Search endpoint
    console.log("Test 3: GET /search?q=piano");
    const searchTest = await testEndpoint("/search?q=piano");
    if (searchTest.status === 200) {
      const response = JSON.parse(searchTest.data);
      console.log("✅ PASSED - Search endpoint working");
      console.log(`   Results found: ${response.count || 0}`);
    } else if (searchTest.status === 400) {
      console.log("⚠️  Search requires query parameter");
    } else {
      console.log(`❌ FAILED - Status: ${searchTest.status}`);
    }
    console.log("");

    // Test 4: 404 handling
    console.log("Test 4: GET /nonexistent (404 test)");
    const notFoundTest = await testEndpoint("/nonexistent");
    if (notFoundTest.status === 404) {
      console.log("✅ PASSED - 404 handler working");
    } else {
      console.log(`❌ FAILED - Status: ${notFoundTest.status}`);
    }
    console.log("");

    console.log("─".repeat(60));
    console.log("✅ Basic tests completed!");
    console.log("\n💡 For comprehensive testing, use the Postman collection");
    console.log("   Import: postman/OverTune.postman_collection.json\n");
  } catch (error) {
    console.log("─".repeat(60));
    console.log("❌ ERROR: Could not connect to server");
    console.log(`   ${error.message}`);
    console.log("\n💡 Make sure the server is running:");
    console.log("   1. Open a new terminal");
    console.log("   2. Run: npm run dev");
    console.log('   3. Wait for "Server running" message');
    console.log("   4. Run this test again\n");
  }
}

runTests();
