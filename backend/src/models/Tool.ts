import mongoose, { Schema, Document } from "mongoose";

export interface ITool extends Document {
  name: string;
  code: string; // barcode/QR
  category?: string;
  photo?: string;

  status: "available" | "assigned" | "maintenance" | "lost";

  assignedTo?: string;
  assignedProject?: string;

  condition: "good" | "damaged" | "needs_repair";

  lastMaintenance?: Date;
  nextMaintenance?: Date;
}

const ToolSchema = new Schema<ITool>(
  {
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    category: String,
    photo: String,

    status: {
      type: String,
      enum: ["available", "assigned", "maintenance", "lost"],
      default: "available",
    },

    assignedTo: String,
    assignedProject: String,

    condition: {
      type: String,
      enum: ["good", "damaged", "needs_repair"],
      default: "good",
    },

    lastMaintenance: Date,
    nextMaintenance: Date,
  },
  { timestamps: true }
);

export default mongoose.model<ITool>("Tool", ToolSchema);
