import mongoose from "mongoose";
import env from "./env.js";

export default async function connectDB() {
  try {
    await mongoose.connect(env.mongoUri);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.warn("MongoDB connection warning:", err.message);
  }
}
