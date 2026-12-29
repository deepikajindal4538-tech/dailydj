import Routine from "../models/Routine.js";

export async function getRoutines(_req, res, next) {
  try {
    const routines = await Routine.find().sort({ createdAt: -1 }).lean();
    res.json(routines);
  } catch (err) {
    next(err);
  }
}

export async function createRoutine(req, res, next) {
  try {
    const routine = await Routine.create(req.body);
    res.status(201).json(routine);
  } catch (err) {
    next(err);
  }
}

export async function updateRoutine(req, res, next) {
  try {
    const routine = await Routine.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!routine) {
      return res.status(404).json({ error: "Routine not found" });
    }
    res.json(routine);
  } catch (err) {
    next(err);
  }
}

export async function deleteRoutine(req, res, next) {
  try {
    const routine = await Routine.findByIdAndDelete(req.params.id).lean();
    if (!routine) {
      return res.status(404).json({ error: "Routine not found" });
    }
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
}
