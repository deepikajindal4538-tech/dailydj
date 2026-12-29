import dotenv from "dotenv";

dotenv.config();

const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/daytrace",
  jwtSecret: process.env.JWT_SECRET || "change-me-in-production",
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  aiApiKey: process.env.AI_API_KEY || "",
};

export default env;
