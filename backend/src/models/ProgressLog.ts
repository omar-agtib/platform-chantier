import mongoose, { Schema, Document } from "mongoose";

export interface IProgressLog extends Document {
  projectId: string;
  milestoneId?: string;

  percentage: number;
  notes?: string;
  photos: string[];

  createdBy: string;
  timestamp: Date;
}

const ProgressLogSchema = new Schema<IProgressLog>(
  {
    projectId: { type: String, required: true },
    milestoneId: { type: String },

    percentage: { type: Number, required: true },
    notes: String,
    photos: [String],

    createdBy: { type: String, required: true },

    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model<IProgressLog>("ProgressLog", ProgressLogSchema);
