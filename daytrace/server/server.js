import express from "express";
import cors from "cors";
import env from "./config/env.js";
import connectDB from "./config/db.js";
import activityRoutes from "./routes/activityRoutes.js";
import routineRoutes from "./routes/routineRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import insightRoutes from "./routes/insightRoutes.js";
import errorHandler from "./middleware/errorHandler.js";
import { startDailySummaryJob } from "./jobs/dailySummaryJob.js";

const app = express();

app.use(cors({ origin: env.clientOrigin, credentials: true }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.use("/api/activities", activityRoutes);
app.use("/api/routines", routineRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/insights", insightRoutes);

app.use(errorHandler);

async function start() {
  await connectDB();
  startDailySummaryJob();
  app.listen(env.port, () => {
    console.log(`DayTrace server listening on http://localhost:${env.port}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
