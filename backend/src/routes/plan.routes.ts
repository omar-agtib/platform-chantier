import { Router } from "express";
import auth from "../middleware/auth.js";
import {
  uploadPlanVersion,
  getPlanVersions,
} from "../controllers/plan.controller.js";

const router = Router();

router.post("/:projectId/version", auth, uploadPlanVersion);
router.get("/:projectId/versions", auth, getPlanVersions);

export default router;
