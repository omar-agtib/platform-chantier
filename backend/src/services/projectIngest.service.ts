import Embedding from "../models/Embedding.js";
import Annotation from "../models/Annotation.js";
import NonConformity from "../models/NonConformity.js";
import Milestone from "../models/Milestone.js";
import { embedText } from "./embedding.service.js";

export const ingestProject = async (projectId: string) => {
  await Embedding.deleteMany({ projectId });

  const [annotations, ncs, milestones] = await Promise.all([
    Annotation.find({ projectId }),
    NonConformity.find({ projectId }),
    Milestone.find({ projectId }),
  ]);

  const items = [
    ...annotations.map((a) => ({
      text: `Annotation: ${a.text || ""} Priority: ${a.priority}`,
      source: "annotation",
      sourceId: a._id.toString(),
    })),
    ...ncs.map((n) => ({
      text: `Non-conformity: ${n.title} Status: ${n.status} Description: ${n.description}`,
      source: "nc",
      sourceId: n._id.toString(),
    })),
    ...milestones.map((m) => ({
      text: `Milestone: ${m.title} Progress: ${m.progress}%`,
      source: "milestone",
      sourceId: m._id.toString(),
    })),
  ];

  for (const item of items) {
    const vector = await embedText(item.text);

    await Embedding.create({
      projectId,
      vector,
      text: item.text,
      source: item.source,
      sourceId: item.sourceId,
    });
  }
};
