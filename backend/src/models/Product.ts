import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  barcode: string;
  unit: string;
  photo?: string;

  stock: number;

  erpId?: string;

  minLevel: number;
  category?: string;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    barcode: { type: String, unique: true, required: true },
    unit: { type: String, required: true },
    photo: { type: String },

    stock: { type: Number, default: 0 },

    erpId: { type: String },

    minLevel: { type: Number, default: 0 },
    category: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IProduct>("Product", ProductSchema);
