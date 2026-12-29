import { Router } from "express";
import { getDailyInsights } from "../controllers/insightController.js";

const router = Router();

router.get("/daily", getDailyInsights);

export default router;
