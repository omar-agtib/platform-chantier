import mongoose, { Schema, Document } from "mongoose";

export interface IToolMaintenance extends Document {
  toolId: string;
  performedBy: string;

  description: string;
  photos: string[];

  timestamp: Date;
}

const ToolMaintenanceSchema = new Schema<IToolMaintenance>(
  {
    toolId: { type: String, required: true },
    performedBy: { type: String, required: true },

    description: { type: String, required: true },
    photos: [String],

    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model<IToolMaintenance>(
  "ToolMaintenance",
  ToolMaintenanceSchema
);
