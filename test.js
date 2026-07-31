const mongoose = require("mongoose");
const User = require("./models/user");
const dotenv = require("dotenv");

dotenv.config();
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/blogify";

async function test() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Connected");
    
    // Attempt to create a user
    const user = await User.create({
      fullName: "Test User",
      email: `test${Date.now()}@test.com`,
      password: "password123",
    });
    console.log("User created successfully:", user);
  } catch (err) {
    console.error("Test Error:", err);
  } finally {
    mongoose.connection.close();
  }
}

test();
