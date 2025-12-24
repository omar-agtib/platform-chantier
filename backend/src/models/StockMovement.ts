import mongoose, { Schema, Document } from "mongoose";

export interface IStockMovement extends Document {
  productId: string;
  projectId?: string;

  quantity: number; // positive for IN, negative for OUT
  type: "IN" | "OUT";

  createdBy: string;

  notes?: string;

  timestamp: Date;
}

const StockMovementSchema = new Schema<IStockMovement>(
  {
    productId: { type: String, required: true },
    projectId: { type: String },

    quantity: { type: Number, required: true },
    type: { type: String, enum: ["IN", "OUT"], required: true },

    createdBy: { type: String, required: true },
    notes: String,

    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model<IStockMovement>(
  "StockMovement",
  StockMovementSchema
);
