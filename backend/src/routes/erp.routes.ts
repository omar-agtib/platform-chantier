import { Router } from "express";
import auth from "../middleware/auth.js";
import {
  manualProductSync,
  manualToolSync,
  manualStockSync,
} from "../controllers/erp.controller.js";

const router = Router();

router.post("/product/:productId", auth, manualProductSync);
router.post("/tool/:toolId", auth, manualToolSync);
router.post("/stock/:movementId", auth, manualStockSync);

export default router;
