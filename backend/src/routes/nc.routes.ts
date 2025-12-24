import { Router } from "express";
import auth from "../middleware/auth.js";

import {
  createNC,
  getNCs,
  updateNC,
  setNCStatus,
} from "../controllers/nc.controller.js";

const router = Router();

router.post("/", auth, createNC);
router.get("/:projectId", auth, getNCs);
router.put("/:ncId", auth, updateNC);
router.put("/:ncId/status", auth, setNCStatus);

export default router;
