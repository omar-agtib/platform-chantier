import type { Request, Response } from "express";
import Project from "../models/Project";

export const uploadPlanVersion = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const { pngUrl, jsonUrl, changelog } = req.body;

    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: "Project not found" });

    const nextVersion = project.planVersions.length + 1;

    project.planVersions.push({
      version: nextVersion,
      pngUrl,
      jsonUrl,
      changelog,
      uploadedBy: (req as any).user.id,
      uploadedAt: new Date(),
    });

    await project.save();

    res.json({
      message: "Plan version added",
      version: nextVersion,
    });
  } catch (err) {
    res.status(500).json({ message: "Upload plan failed", err });
  }
};

export const getPlanVersions = async (req: Request, res: Response) => {
  const project = await Project.findById(req.params.projectId);
  res.json(project?.planVersions || []);
};
