import { getSummary } from "./analyticsService.js";

export async function generateDailyInsights(date) {
  const summary = await getSummary("day");
  const insights = [];

  if (summary.activityCount === 0) {
    insights.push({
      type: "info",
      message: "No activities recorded yet today. Start tracking via the extension or add one manually.",
    });
  } else {
    insights.push({
      type: "focus",
      message: `Your focus score is ${summary.focusScore}% across ${summary.activityCount} activities.`,
    });

    if (summary.focusScore < 50) {
      insights.push({
        type: "suggestion",
        message: "Consider blocking a 45-minute uninterrupted work session to boost focus.",
      });
    } else {
      insights.push({
        type: "praise",
        message: "Strong focus ratio today. Remember to schedule short recovery breaks.",
      });
    }
  }

  return {
    date: date || new Date().toISOString().slice(0, 10),
    focusScore: summary.focusScore,
    insights,
  };
}
