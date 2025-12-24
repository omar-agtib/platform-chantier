import OpenAI from "openai";
import { AI_CONFIG } from "../config/ai.js";

export const llm = new OpenAI({
  apiKey: AI_CONFIG.apiKey,
  baseURL:
    AI_CONFIG.provider === "azure"
      ? process.env.AZURE_OPENAI_ENDPOINT
      : "https://api.openai.com/v1",
});
