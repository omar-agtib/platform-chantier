import type { Request, Response } from "express";
import Milestone from "../models/Milestone";
import ProgressLog from "../models/ProgressLog";
import { calculateProjectProgress } from "../utils/calcProjectProgress";
import { io } from "../sockets/websocket";

export const createMilestone = async (req: Request, res: Response) => {
  try {
    const milestone = await Milestone.create(req.body);
    res.json(milestone);
  } catch (err) {
    res.status(500).json({ message: "Milestone creation failed", err });
  }
};

export const updateMilestone = async (req: Request, res: Response) => {
  try {
    const { milestoneId } = req.params;
    const milestone = await Milestone.findById(milestoneId);
    if (!milestone) return res.status(404).json({ message: "Not found" });

    Object.assign(milestone, req.body);

    milestone.history.push({
      action: "updated",
      userId: (req as any).user.id,
      timestamp: new Date(),
    });

    if (milestone.progress === 100 && !milestone.completed) {
      milestone.completed = true;
      milestone.completedAt = new Date();
      milestone.history.push({
        action: "completed",
        userId: (req as any).user.id,
        timestamp: new Date(),
      });
    }

    await milestone.save();

    const projectProgress = await calculateProjectProgress(milestone.projectId);
    io.to(milestone.projectId).emit("progress_update", {
      milestone,
      projectProgress,
    });

    res.json({ milestone, projectProgress });
  } catch (err) {
    res.status(500).json({ message: "Update milestone failed", err });
  }
};

export const addProgressLog = async (req: Request, res: Response) => {
  try {
    const log = await ProgressLog.create({
      ...req.body,
      createdBy: (req as any).user.id,
    });

    if (log.milestoneId) {
      const milestone = await Milestone.findById(log.milestoneId);
      if (milestone) {
        milestone.progress = log.percentage;
        milestone.history.push({
          action: "progress_log_added",
          userId: (req as any).user.id,
          timestamp: new Date(),
        });

        if (log.percentage === 100) {
          milestone.completed = true;
          milestone.completedAt = new Date();
        }

        await milestone.save();
      }
    }

    const projectProgress = await calculateProjectProgress(log.projectId);
    io.to(log.projectId).emit("progress_log_created", {
      log,
      projectProgress,
    });

    res.json({ log, projectProgress });
  } catch (err) {
    res.status(500).json({ message: "Add progress log failed", err });
  }
};

export const getMilestones = async (req: Request, res: Response) => {
  const list = await Milestone.find({ projectId: req.params.projectId });
  res.json(list);
};

export const getProgressLogs = async (req: Request, res: Response) => {
  const logs = await ProgressLog.find({ projectId: req.params.projectId });
  res.json(logs);
};
