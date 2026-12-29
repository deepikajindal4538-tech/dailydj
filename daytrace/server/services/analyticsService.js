import Activity from "../models/Activity.js";

export async function getSummary(range = "day") {
  const now = new Date();
  const start = new Date(now);

  if (range === "week") {
    start.setDate(now.getDate() - 7);
  } else if (range === "month") {
    start.setDate(now.getDate() - 30);
  } else {
    start.setHours(0, 0, 0, 0);
  }

  const activities = await Activity.find({ startedAt: { $gte: start } }).lean();

  const byCategory = {};
  let totalSeconds = 0;

  for (const act of activities) {
    totalSeconds += act.durationSeconds || 0;
    byCategory[act.category] = (byCategory[act.category] || 0) + (act.durationSeconds || 0);
  }

  const focusedSeconds = (byCategory.work || 0) + (byCategory.learning || 0);
  const focusScore = totalSeconds > 0 ? Math.round((focusedSeconds / totalSeconds) * 100) : 0;

  return {
    range,
    totalSeconds,
    activityCount: activities.length,
    focusScore,
    byCategory,
  };
}
