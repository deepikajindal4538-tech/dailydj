import {
  listActivities,
  createActivity,
  removeActivity,
} from "../services/activityService.js";

export async function getActivities(req, res, next) {
  try {
    const items = await listActivities(req.query);
    res.json(items);
  } catch (err) {
    next(err);
  }
}

export async function postActivity(req, res, next) {
  try {
    const created = await createActivity(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function deleteActivity(req, res, next) {
  try {
    const deleted = await removeActivity(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Activity not found" });
    }
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
}
