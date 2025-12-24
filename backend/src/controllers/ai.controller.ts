import type { Request, Response } from "express";
import { embedText } from "../services/embedding.service";
import { vectorSearch } from "../services/vectorSearch.service";
import { llm } from "../services/llmClient";

export const chatWithAI = async (req: Request, res: Response) => {
  try {
    const { projectId, message } = req.body;

    // 1. Embed the question
    const vector = await embedText(message);

    // 2. Retrieve relevant context
    const results = await vectorSearch(projectId, vector);

    const context = results.map((r) => `• (${r.source}) ${r.text}`).join("\n");

    // 3. Ask the LLM
    const completion = await llm.chat.completions.create({
      model: process.env.AI_MODEL || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are an AI assistant for construction project management.
          Use the provided project context to answer accurately.
          If the user asks for suggestions, provide practical site‑management advice.`,
        },
        {
          role: "user",
          content: `User question: ${message}\n\nRelevant project context:\n${context}`,
        },
      ],
    });

    res.json({
      answer: completion?.choices[0]?.message.content,
      contextUsed: results,
    });
  } catch (err: any) {
    res.status(500).json({ message: "AI error", error: err.message });
  }
};
