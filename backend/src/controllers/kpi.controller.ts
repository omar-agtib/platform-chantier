import type { Request, Response } from "express";
import Project from "../models/Project";
import Annotation from "../models/Annotation";
import NonConformity from "../models/NonConformity";
import Product from "../models/Product";
import Tool from "../models/Tool";
import Milestone from "../models/Milestone";
import StockMovement from "../models/StockMovement";
import { calculateProjectProgress } from "../utils/calcProjectProgress";

export const getProjectKPIs = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;

    const [annotations, ncs, tools, milestones, stockMovements] =
      await Promise.all([
        Annotation.find({ projectId }),
        NonConformity.find({ projectId }),
        Tool.find({ assignedProject: projectId }),
        Milestone.find({ projectId }),
        StockMovement.find({ projectId }),
      ]);

    const projectProgress = await calculateProjectProgress(projectId);

    const completedMilestones = milestones.filter((m) => m.completed).length;
    const totalMilestones = milestones.length;

    const kpis = {
      annotations: {
        total: annotations.length,
        unresolved: annotations.filter((a) => !a.resolved).length,
      },

      nonConformities: {
        total: ncs.length,
        opened: ncs.filter((n) => n.status === "open").length,
        inProgress: ncs.filter((n) => n.status === "in_progress").length,
        resolved: ncs.filter((n) => n.status === "resolved").length,
        validated: ncs.filter((n) => n.status === "validated").length,
      },

      tools: {
        assigned: tools.length,
        inMaintenance: tools.filter((t) => t.status === "maintenance").length,
      },

      progress: {
        overall: projectProgress,
        milestones: {
          completed: completedMilestones,
          total: totalMilestones,
        },
      },

      stock: {
        movements: stockMovements.length,
        lastMovements: stockMovements.slice(-10),
      },
    };

    res.json(kpis);
  } catch (err) {
    res.status(500).json({ message: "Failed to load KPIs", err });
  }
};

export const getGlobalDashboard = async (req: Request, res: Response) => {
  try {
    const [projects, ncs, tools, products] = await Promise.all([
      Project.find(),
      NonConformity.find(),
      Tool.find(),
      Product.find(),
    ]);

    const kpis = {
      global: {
        projects: projects.length,
        ncs: ncs.length,
        tools: tools.length,
        products: products.length,
      },

      toolStatus: {
        available: tools.filter((t) => t.status === "available").length,
        assigned: tools.filter((t) => t.status === "assigned").length,
        maintenance: tools.filter((t) => t.status === "maintenance").length,
      },

      stockAlerts: products.filter((p) => p.stock <= p.minLevel),

      ncStatus: {
        open: ncs.filter((n) => n.status === "open").length,
        inProgress: ncs.filter((n) => n.status === "in_progress").length,
        resolved: ncs.filter((n) => n.status === "resolved").length,
        validated: ncs.filter((n) => n.status === "validated").length,
      },
    };

    res.json(kpis);
  } catch (err) {
    res.status(500).json({ message: "Failed to load dashboard", err });
  }
};
