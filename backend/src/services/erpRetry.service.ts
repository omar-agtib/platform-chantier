import ERPQueue from "../models/ERPQueue.js";
import {
  syncProductToERP,
  syncToolToERP,
  syncStockMovement,
} from "./erpSync.service.js";

export const processERPQueue = async () => {
  const pending = await ERPQueue.find().limit(15);

  for (const task of pending) {
    try {
      if (task.type === "product_sync") {
        await syncProductToERP(task.payload.productId);
      } else if (task.type === "tool_sync") {
        await syncToolToERP(task.payload.toolId);
      } else if (task.type === "stock_sync") {
        await syncStockMovement(task.payload.movementId);
      }

      await task.deleteOne();
    } catch (err: any) {
      task.retries += 1;
      task.lastError = err.message;
      await task.save();
    }
  }
};
