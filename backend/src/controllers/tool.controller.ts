import type { Request, Response } from "express";
import Tool from "../models/Tool";
import ToolAssignment from "../models/ToolAssignment";
import ToolMaintenance from "../models/ToolMaintenance";
import { io } from "../sockets/websocket";

export const createTool = async (req: Request, res: Response) => {
  try {
    const tool = await Tool.create(req.body);
    res.json(tool);
  } catch (err) {
    res.status(500).json({ message: "Create tool failed", err });
  }
};

export const getTools = async (req: Request, res: Response) => {
  const list = await Tool.find();
  res.json(list);
};

export const getToolByCode = async (req: Request, res: Response) => {
  const { code } = req.params;
  const tool = await Tool.findOne({ code });

  if (!tool) return res.status(404).json({ message: "Tool not found" });

  res.json(tool);
};

export const assignTool = async (req: Request, res: Response) => {
  try {
    const { toolId } = req.params;
    const { userId, projectId } = req.body;

    const tool = await Tool.findById(toolId);
    if (!tool) return res.status(404).json({ message: "Tool not found" });

    if (tool.status !== "available")
      return res.status(400).json({ message: "Tool not available" });

    tool.status = "assigned";
    tool.assignedTo = userId;
    tool.assignedProject = projectId;
    await tool.save();

    const assignment = await ToolAssignment.create({
      toolId,
      userId,
      projectId,
      assignedBy: (req as any).user.id,
    });

    io.emit("tool_assigned", { tool, assignment });

    res.json({ tool, assignment });
  } catch (err) {
    res.status(500).json({ message: "Assign failed", err });
  }
};

export const returnTool = async (req: Request, res: Response) => {
  try {
    const { toolId } = req.params;

    const tool = await Tool.findById(toolId);
    if (!tool) return res.status(404).json({ message: "Tool not found" });

    const assignment = await ToolAssignment.findOne({
      toolId,
      status: "assigned",
    });

    if (!assignment)
      return res.status(400).json({ message: "No active assignment" });

    tool.status = "available";
    tool.assignedTo = undefined;
    tool.assignedProject = undefined;
    await tool.save();

    assignment.status = "returned";
    assignment.returnDate = new Date();
    assignment.returnedBy = (req as any).user.id;
    await assignment.save();

    io.emit("tool_returned", { tool, assignment });

    res.json({ tool, assignment });
  } catch (err) {
    res.status(500).json({ message: "Return failed", err });
  }
};

export const addMaintenance = async (req: Request, res: Response) => {
  try {
    const { toolId } = req.params;
    const { description, photos } = req.body;

    const tool = await Tool.findById(toolId);
    if (!tool) return res.status(404).json({ message: "Tool not found" });

    tool.status = "maintenance";
    tool.lastMaintenance = new Date();
    tool.nextMaintenance = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await tool.save();

    const record = await ToolMaintenance.create({
      toolId,
      performedBy: (req as any).user.id,
      description,
      photos,
    });

    io.emit("tool_maintenance", { tool, record });

    res.json({ tool, record });
  } catch (err) {
    res.status(500).json({ message: "Maintenance failed", err });
  }
};
