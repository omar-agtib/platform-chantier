import { Router } from "express";
import auth from "../middleware/auth.js";
import { requireRole } from "../middleware/permissions.js";
import {
  createProject,
  getProjects,
  getProjectById,
} from "../controllers/project.controller.js";

const router = Router();

router.post("/", auth, requireRole("project_manager"), createProject);
router.get("/", auth, getProjects);
router.get("/:id", auth, getProjectById);

export default router;
