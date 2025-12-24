import type { Request, Response } from "express";
import NonConformity from "../models/NonConformity";
import { io } from "../sockets/websocket";

export const createNC = async (req: Request, res: Response) => {
  try {
    const {
      projectId,
      annotationId,
      title,
      description,
      photos,
      priority,
      assignedTo,
      deadline,
    } = req.body;

    const nc = await NonConformity.create({
      projectId,
      annotationId,
      title,
      description,
      photos,
      priority,
      assignedTo,
      deadline,
      createdBy: (req as any).user.id,
      history: [
        {
          action: "created",
          userId: (req as any).user.id,
          timestamp: new Date(),
        },
      ],
    });

    io.to(projectId).emit("nc_created", nc);

    res.json(nc);
  } catch (err) {
    res.status(500).json({ message: "NC creation failed", err });
  }
};

export const getNCs = async (req: Request, res: Response) => {
  const { projectId } = req.params;
  const data = await NonConformity.find({ projectId });
  res.json(data);
};

export const updateNC = async (req: Request, res: Response) => {
  try {
    const { ncId } = req.params;
    const nc = await NonConformity.findById(ncId);
    if (!nc) return res.status(404).json({ message: "Not found" });

    Object.assign(nc, req.body);

    nc.history.push({
      action: "updated",
      userId: (req as any).user.id,
      timestamp: new Date(),
    });

    await nc.save();
    io.to(nc.projectId).emit("nc_updated", nc);

    res.json(nc);
  } catch (err) {
    res.status(500).json({ message: "Update failed", err });
  }
};

export const setNCStatus = async (req: Request, res: Response) => {
  try {
    const { ncId } = req.params;
    const { status } = req.body;

    const nc = await NonConformity.findById(ncId);
    if (!nc) return res.status(404).json({ message: "Not found" });

    nc.status = status;
    nc.history.push({
      action: `status_${status}`,
      userId: (req as any).user.id,
      timestamp: new Date(),
    });

    await nc.save();
    io.to(nc.projectId).emit("nc_status_changed", nc);

    res.json(nc);
  } catch (err) {
    res.status(500).json({ message: "Set status failed", err });
  }
};
