import type { Request, Response } from "express";
import Project from "../models/Project";

export const createProject = async (req: Request, res: Response) => {
  try {
    const { name, description, members } = req.body;

    const project = await Project.create({
      name,
      description,
      members,
    });

    res.json(project);
  } catch (err) {
    res.status(500).json({ message: "Create project failed", err });
  }
};

export const getProjects = async (req: Request, res: Response) => {
  const projects = await Project.find();
  res.json(projects);
};

export const getProjectById = async (req: Request, res: Response) => {
  const project = await Project.findById(req.params.id);
  res.json(project);
};
