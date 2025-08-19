require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MongoDB_URI;
    if (!mongoUri) {
      throw new Error(
        "MongoDB connection string not found. Please set MONGODB_URI in your environment."
      );
    }
    await mongoose.connect(mongoUri, {});
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    // Do not exit the process; allow the server to continue running
    // so that routes not dependent on the database can still function.
  }
};

module.exports = connectDB;
