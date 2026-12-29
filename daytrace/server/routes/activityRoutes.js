import { Router } from "express";
import {
  getActivities,
  postActivity,
  deleteActivity,
} from "../controllers/activityController.js";

const router = Router();

router.get("/", getActivities);
router.post("/", postActivity);
router.delete("/:id", deleteActivity);

export default router;
