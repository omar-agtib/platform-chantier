import { Router } from "express";
import auth from "../middleware/auth.js";

import {
  createMilestone,
  updateMilestone,
  addProgressLog,
  getMilestones,
  getProgressLogs,
} from "../controllers/progress.controller.js";

const router = Router();

router.post("/milestone", auth, createMilestone);
router.put("/milestone/:milestoneId", auth, updateMilestone);

router.post("/log", auth, addProgressLog);

router.get("/milestones/:projectId", auth, getMilestones);
router.get("/logs/:projectId", auth, getProgressLogs);

export default router;
