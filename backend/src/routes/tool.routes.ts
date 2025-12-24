import { Router } from "express";
import auth from "../middleware/auth.js";
import { requireRole } from "../middleware/permissions.js";

import {
  createTool,
  getTools,
  getToolByCode,
  assignTool,
  returnTool,
  addMaintenance,
} from "../controllers/tool.controller.js";

const router = Router();

router.post("/", auth, requireRole("storekeeper"), createTool);
router.get("/", auth, getTools);

router.get("/code/:code", auth, getToolByCode);

router.post("/:toolId/assign", auth, requireRole("storekeeper"), assignTool);
router.post("/:toolId/return", auth, requireRole("storekeeper"), returnTool);
router.post(
  "/:toolId/maintenance",
  auth,
  requireRole("storekeeper"),
  addMaintenance
);

export default router;
