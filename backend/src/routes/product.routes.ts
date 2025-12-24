import { Router } from "express";
import auth from "../middleware/auth.js";
import { requireRole } from "../middleware/permissions.js";

import {
  createProduct,
  getProducts,
  getProductByBarcode,
  moveStock,
} from "../controllers/product.controller.js";

const router = Router();

router.post("/", auth, requireRole("storekeeper"), createProduct);
router.get("/", auth, getProducts);
router.get("/barcode/:barcode", auth, getProductByBarcode);

router.post("/:productId/move", auth, requireRole("storekeeper"), moveStock);

export default router;
