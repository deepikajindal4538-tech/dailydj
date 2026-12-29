import { getSummary } from "../services/analyticsService.js";

export async function getAnalyticsSummary(req, res, next) {
  try {
    const summary = await getSummary(req.query.range);
    res.json(summary);
  } catch (err) {
    next(err);
  }
}
