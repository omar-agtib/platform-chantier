import { llm } from "./llmClient.js";
import { AI_CONFIG } from "../config/ai.js";

export const embedText = async (text: string) => {
  const result = await llm.embeddings.create({
    model: AI_CONFIG.embeddingModel,
    input: text,
  });

  return result.data[0]?.embedding;
};
