import mongoose, { Schema, Document } from "mongoose";

export interface IEmbedding extends Document {
  projectId: string;
  text: string;
  vector: number[];
  source: string; // nc / annotation / milestone / note
  sourceId: string;
}

const EmbeddingSchema = new Schema<IEmbedding>(
  {
    projectId: String,
    text: String,
    vector: [Number],
    source: String,
    sourceId: String,
  },
  { timestamps: true }
);

export default mongoose.model<IEmbedding>("Embedding", EmbeddingSchema);
