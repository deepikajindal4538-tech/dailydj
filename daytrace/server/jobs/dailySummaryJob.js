import cron from "node-cron";
import { generateDailyInsights } from "../services/aiService.js";

export function startDailySummaryJob() {
  // Run every day at 23:55
  cron.schedule("55 23 * * *", async () => {
    try {
      const summary = await generateDailyInsights();
      console.log("[dailySummaryJob] Generated summary:", summary.date, summary.focusScore);
    } catch (err) {
      console.error("[dailySummaryJob] Error:", err.message);
    }
  });
}
