import { Router } from "express";
import auth from "../middleware/auth";
import { chatWithAI } from "../controllers/ai.controller";

const router = Router();

router.post("/chat", auth, chatWithAI);

export default router;
