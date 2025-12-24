import { Router } from "express";
import User from "../models/User.js";
import authMiddleware from "../middleware/auth.js";
import { requireRole } from "../middleware/permissions.js";

const router = Router();

router.get("/", authMiddleware, requireRole("admin"), async (req, res) => {
  const users = await User.find();
  res.json(users);
});

export default router;
