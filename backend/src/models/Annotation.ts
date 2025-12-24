import mongoose, { Schema, Document } from "mongoose";

export interface IPoint {
  x: number;
  y: number;
}

export interface IAnnotation extends Document {
  projectId: string;
  planVersion: number;
  type: "pin" | "area" | "polyline" | "text";

  points: IPoint[];
  text: string;
  priority: "low" | "medium" | "high" | "urgent";

  createdBy: string;
  assignedTo?: string;
  photos: string[];

  history: {
    action: string;
    userId: string;
    timestamp: Date;
  }[];

  resolved: boolean;
}

const PointSchema = new Schema<IPoint>(
  {
    x: Number,
    y: Number,
  },
  { _id: false }
);

const AnnotationSchema = new Schema<IAnnotation>(
  {
    projectId: { type: String, required: true },
    planVersion: { type: Number, required: true },

    type: {
      type: String,
      enum: ["pin", "area", "polyline", "text"],
      required: true,
    },

    points: [PointSchema],
    text: { type: String },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "low",
    },

    createdBy: { type: String, required: true },
    assignedTo: { type: String },

    photos: [String],

    history: [
      {
        action: String,
        userId: String,
        timestamp: { type: Date, default: Date.now },
      },
    ],

    resolved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IAnnotation>("Annotation", AnnotationSchema);
