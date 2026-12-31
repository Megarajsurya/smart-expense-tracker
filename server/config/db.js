const mongoose = require("mongoose");

module.exports = async function connectDB() {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is required.");
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
  console.log("MongoDB connected successfully");
  // Log only non-secret connection metadata to verify the deployed database target.
  console.log("MongoDB database:", mongoose.connection.name, "| host:", mongoose.connection.host);
};
