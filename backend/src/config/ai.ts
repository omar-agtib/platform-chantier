export const AI_CONFIG = {
  provider: process.env.AI_PROVIDER || "openai",
  apiKey: process.env.AI_API_KEY || "",
  model: process.env.AI_MODEL || "gpt-4o-mini",
  embeddingModel: process.env.AI_EMBEDDING_MODEL || "text-embedding-3-small",
};
