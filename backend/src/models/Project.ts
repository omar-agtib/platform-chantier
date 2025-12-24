import mongoose, { Schema, Document } from "mongoose";

export interface IPlanVersion {
  version: number;
  pngUrl: string;
  jsonUrl: string;
  uploadedBy: string;
  uploadedAt: Date;
  changelog: string;
}

export interface IProject extends Document {
  name: string;
  description: string;
  members: string[];
  planVersions: IPlanVersion[];
}

const PlanVersionSchema = new Schema<IPlanVersion>(
  {
    version: { type: Number, required: true },
    pngUrl: { type: String, required: true },
    jsonUrl: { type: String, required: true },
    uploadedBy: { type: String, required: true },
    uploadedAt: { type: Date, default: Date.now },
    changelog: { type: String, default: "" },
  },
  { _id: false }
);

const ProjectSchema = new Schema<IProject>(
  {
    name: { type: String, required: true },
    description: { type: String },
    members: [{ type: String, ref: "User" }],
    planVersions: [PlanVersionSchema],
  },
  { timestamps: true }
);

export default mongoose.model<IProject>("Project", ProjectSchema);
