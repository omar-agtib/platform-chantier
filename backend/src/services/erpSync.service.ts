import ERPQueue from "../models/ERPQueue.js";
import Product from "../models/Product.js";
import Tool from "../models/Tool.js";
import StockMovement from "../models/StockMovement.js";
import { erpPost, erpPut } from "./erpClient.js";

export const syncProductToERP = async (productId: string) => {
  const product = await Product.findById(productId);
  if (!product) return;

  try {
    await erpPut(`/products/${product.erpId || ""}`, {
      name: product.name,
      barcode: product.barcode,
      stock: product.stock,
      unit: product.unit,
    });
  } catch (err: any) {
    await ERPQueue.create({
      type: "product_sync",
      payload: { productId },
      lastError: err.message,
    });
  }
};

export const syncToolToERP = async (toolId: string) => {
  const tool = await Tool.findById(toolId);
  if (!tool) return;

  try {
    await erpPut(`/tools/${tool.code}`, {
      name: tool.name,
      status: tool.status,
      condition: tool.condition,
    });
  } catch (err: any) {
    await ERPQueue.create({
      type: "tool_sync",
      payload: { toolId },
      lastError: err.message,
    });
  }
};

export const syncStockMovement = async (movementId: string) => {
  const movement = await StockMovement.findById(movementId);
  if (!movement) return;

  try {
    await erpPost("/stock/movement", {
      productId: movement.productId,
      quantity: movement.quantity,
      type: movement.type,
      timestamp: movement.timestamp,
    });
  } catch (err: any) {
    await ERPQueue.create({
      type: "stock_sync",
      payload: { movementId },
      lastError: err.message,
    });
  }
};
