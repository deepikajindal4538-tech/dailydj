import Activity from "../models/Activity.js";

export async function listActivities({ date, category, limit = 100 } = {}) {
  const filter = {};
  if (category) filter.category = category;
  if (date) {
    const start = new Date(`${date}T00:00:00.000Z`);
    const end = new Date(`${date}T23:59:59.999Z`);
    filter.startedAt = { $gte: start, $lte: end };
  }

  return Activity.find(filter).sort({ startedAt: -1 }).limit(Number(limit)).lean();
}

export async function createActivity(payload) {
  const activity = new Activity(payload);
  return activity.save();
}

export async function removeActivity(id) {
  return Activity.findByIdAndDelete(id).lean();
}
