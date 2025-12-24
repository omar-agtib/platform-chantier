import type { Request, Response } from "express";
import Product from "../models/Product";
import StockMovement from "../models/StockMovement";
import { io } from "../sockets/websocket";

export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Create product failed", err });
  }
};

export const getProducts = async (req: Request, res: Response) => {
  const list = await Product.find();
  res.json(list);
};

export const getProductByBarcode = async (req: Request, res: Response) => {
  const { barcode } = req.params;
  const product = await Product.findOne({ barcode });

  if (!product) return res.status(404).json({ message: "Product not found" });

  res.json(product);
};

export const moveStock = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    const { quantity, projectId, notes } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const type = quantity > 0 ? "IN" : "OUT";

    product.stock += quantity;
    await product.save();

    const movement = await StockMovement.create({
      productId,
      projectId,
      quantity,
      type,
      createdBy: (req as any).user.id,
      notes,
    });

    io.emit("stock_updated", { product, movement });

    res.json({ product, movement });
  } catch (err) {
    res.status(500).json({ message: "Stock movement failed", err });
  }
};
