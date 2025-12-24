import { Router } from "express";
import auth from "../middleware/auth";

import {
  createAnnotation,
  getAnnotations,
  updateAnnotation,
  resolveAnnotation,
} from "../controllers/annotation.controller";

const router = Router();

router.post("/", auth, createAnnotation);

router.get("/:projectId/:planVersion", auth, getAnnotations);

router.put("/:annotationId", auth, updateAnnotation);

router.put("/:annotationId/resolve", auth, resolveAnnotation);

export default router;
