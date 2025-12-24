import Milestone from "../models/Milestone.js";

export const calculateProjectProgress = async (projectId: string) => {
  const milestones = await Milestone.find({ projectId });

  if (milestones.length === 0) return 0;

  const sum = milestones.reduce((acc, m) => acc + m.progress, 0);
  return Math.round(sum / milestones.length);
};
