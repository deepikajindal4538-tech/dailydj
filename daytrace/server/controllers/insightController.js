import { generateDailyInsights } from "../services/aiService.js";

export async function getDailyInsights(req, res, next) {
  try {
    const result = await generateDailyInsights(req.query.date);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
