import mongoose, { Schema, Document } from "mongoose";

export interface IToolAssignment extends Document {
  toolId: string;
  userId?: string;
  projectId?: string;

  assignedBy: string;
  returnedBy?: string;

  status: "assigned" | "returned";

  timestamp: Date;
  returnDate?: Date;
}

const ToolAssignmentSchema = new Schema<IToolAssignment>(
  {
    toolId: { type: String, required: true },
    userId: { type: String },
    projectId: { type: String },

    assignedBy: { type: String, required: true },
    returnedBy: { type: String },

    status: {
      type: String,
      enum: ["assigned", "returned"],
      default: "assigned",
    },

    timestamp: { type: Date, default: Date.now },
    returnDate: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model<IToolAssignment>(
  "ToolAssignment",
  ToolAssignmentSchema
);
