import { Router } from "express";
import auth from "../middleware/auth.js";
import {
  getProjectKPIs,
  getGlobalDashboard,
} from "../controllers/kpi.controller.js";

const router = Router();

router.get("/project/:projectId", auth, getProjectKPIs);
router.get("/global", auth, getGlobalDashboard);

export default router;
