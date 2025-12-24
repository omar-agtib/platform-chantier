import Embedding from "../models/Embedding.js";

const cosine = (a: number[], b: number[]) => {
  let dot = 0,
    normA = 0,
    normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
};

export const vectorSearch = async (
  projectId: string,
  queryVector: number[]
) => {
  const embeddings = await Embedding.find({ projectId });

  const scored = embeddings.map((e) => ({
    ...e.toObject(),
    score: cosine(e.vector, queryVector),
  }));

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, 5); // return top 5
};
