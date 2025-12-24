import express from "express";
import cors from "cors";
import http from "http";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import projectRoutes from "./routes/project.routes.js";
import planRoutes from "./routes/plan.routes.js";
import annotationRoutes from "./routes/annotation.routes.js";
import ncRoutes from "./routes/nc.routes.js";
import productRoutes from "./routes/product.routes.js";
import toolRoutes from "./routes/tool.routes.js";
import progressRoutes from "./routes/progress.routes.js";
import kpiRoutes from "./routes/kpi.routes.js";
import erpRoutes from "./routes/erp.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import { startERPScheduler } from "./scheduler/erpScheduler.js";
import { setupWebsocket } from "./sockets/websocket.js";
dotenv.config();

const app = express();
const server = http.createServer(app);

// WebSockets
setupWebsocket(server);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/plans", planRoutes);
app.use("/api/annotations", annotationRoutes);
app.use("/api/nc", ncRoutes);
app.use("/api/products", productRoutes);
app.use("/api/tools", toolRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/kpi", kpiRoutes);
app.use("/api/erp", erpRoutes);
startERPScheduler();
app.use("/api/ai", aiRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => console.log("🔥 MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));

// Start server
const PORT = process.env.PORT || 5001;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
