import mongoose, { Schema, Document } from "mongoose";

export interface IMilestone extends Document {
  projectId: string;
  title: string;
  description?: string;

  targetDate: Date;
  completed: boolean;
  completedAt?: Date;

  progress: number; // 0–100 %

  photos: string[];

  history: {
    action: string;
    userId: string;
    timestamp: Date;
  }[];
}

const MilestoneSchema = new Schema<IMilestone>(
  {
    projectId: { type: String, required: true },
    title: { type: String, required: true },
    description: String,

    targetDate: { type: Date, required: true },
    completed: { type: Boolean, default: false },
    completedAt: Date,

    progress: { type: Number, default: 0 },

    photos: [String],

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

export default mongoose.model<IMilestone>("Milestone", MilestoneSchema);
