import type { Request, Response } from "express";
import {
  syncProductToERP,
  syncToolToERP,
  syncStockMovement,
} from "../services/erpSync.service";

export const manualProductSync = async (req: Request, res: Response) => {
  await syncProductToERP(req.params.productId);
  res.json({ message: "Product sync queued/executed" });
};

export const manualToolSync = async (req: Request, res: Response) => {
  await syncToolToERP(req.params.toolId);
  res.json({ message: "Tool sync queued/executed" });
};

export const manualStockSync = async (req: Request, res: Response) => {
  await syncStockMovement(req.params.movementId);
  res.json({ message: "Stock sync queued/executed" });
};
