const mongoose = require("mongoose");
require("dotenv").config();

async function test() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB Atlas!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Connection failed:");
    console.error(err);
    process.exit(1);
  }
}

test();