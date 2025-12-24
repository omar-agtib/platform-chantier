import mongoose, { Schema, Document } from "mongoose";

export interface INC extends Document {
  projectId: string;
  annotationId?: string;
  title: string;
  description: string;
  photos: string[];

  status: "open" | "in_progress" | "resolved" | "validated";
  priority: "low" | "medium" | "high" | "urgent";

  createdBy: string;
  assignedTo?: string;

  deadline?: Date;

  history: {
    action: string;
    userId: string;
    timestamp: Date;
  }[];
}

const NCSchema = new Schema<INC>(
  {
    projectId: { type: String, required: true },
    annotationId: { type: String },

    title: { type: String, required: true },
    description: { type: String },

    photos: [String],

    status: {
      type: String,
      enum: ["open", "in_progress", "resolved", "validated"],
      default: "open",
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "low",
    },

    createdBy: { type: String, required: true },
    assignedTo: { type: String },

    deadline: { type: Date },

    history: [
      {
        action: String,
        userId: String,
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model<INC>("NonConformity", NCSchema);
