import type { RequestHandler } from "express";
import Annotation from "../models/Annotation";
import { io } from "../sockets/websocket";

// Types for request body and params
interface CreateAnnotationBody {
  projectId: string;
  planVersion: string;
  type: string;
  points: any[];
  text?: string;
  priority?: string;
  assignedTo?: string;
  photos?: string[];
}

interface GetAnnotationsParams {
  projectId: string;
  planVersion: string;
}

interface UpdateAnnotationParams {
  annotationId: string;
}

// Create a new annotation
export const createAnnotation: RequestHandler
  {},
  any,
  CreateAnnotationBody
> = async (req, res) => {
  try {
    const {
      projectId,
      planVersion,
      type,
      points,
      text,
      priority,
      assignedTo,
      photos,
    } = req.body;

    const annotation = await Annotation.create({
      projectId,
      planVersion,
      type,
      points,
      text,
      priority,
      assignedTo,
      photos,
      createdBy: (req as any).user.id,
      history: [
        {
          action: "created",
          userId: (req as any).user.id,
          timestamp: new Date(),
        },
      ],
    });

    io.to(projectId).emit("annotation_created", annotation);

    res.json(annotation);
  } catch (err) {
    res.status(500).json({ message: "Failed to create annotation", err });
  }
};

// Get all annotations for a project and planVersion
export const getAnnotations: RequestHandler<GetAnnotationsParams> = async (
  req,
  res
) => {
  try {
    const { projectId, planVersion } = req.params;

    const data = await Annotation.find({
      projectId,
      planVersion: Number(planVersion),
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to get annotations", err });
  }
};

// Update an annotation
export const updateAnnotation: RequestHandler
  UpdateAnnotationParams,
  any,
  Partial<CreateAnnotationBody>
> = async (req, res) => {
  try {
    const { annotationId } = req.params;

    const annotation = await Annotation.findById(annotationId);
    if (!annotation) return res.status(404).json({ message: "Not found" });

    Object.assign(annotation, req.body);

    annotation.history.push({
      action: "updated",
      userId: (req as any).user.id,
      timestamp: new Date(),
    });

    await annotation.save();

    io.to(annotation.projectId).emit("annotation_updated", annotation);

    res.json(annotation);
  } catch (err) {
    res.status(500).json({ message: "Failed to update annotation", err });
  }
};

// Resolve an annotation
export const resolveAnnotation: RequestHandler<UpdateAnnotationParams> = async (
  req,
  res
) => {
  try {
    const { annotationId } = req.params;

    const annotation = await Annotation.findById(annotationId);
    if (!annotation) return res.status(404).json({ message: "Not found" });

    annotation.resolved = true;
    annotation.history.push({
      action: "resolved",
      userId: (req as any).user.id,
      timestamp: new Date(),
    });

    await annotation.save();

    io.to(annotation.projectId).emit("annotation_resolved", annotation);

    res.json(annotation);
  } catch (err) {
    res.status(500).json({ message: "Resolve failed", err });
  }
};