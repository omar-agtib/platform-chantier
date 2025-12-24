import mongoose, { Schema, Document } from "mongoose";

export interface IERPQueue extends Document {
  type: string;
  payload: any;
  retries: number;
  lastError?: string;
}

const ERPQueueSchema = new Schema<IERPQueue>(
  {
    type: { type: String, required: true },
    payload: Schema.Types.Mixed,
    retries: { type: Number, default: 0 },
    lastError: String,
  },
  { timestamps: true }
);

export default mongoose.model<IERPQueue>("ERPQueue", ERPQueueSchema);
