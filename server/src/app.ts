import express from "express";
import cors from "cors";
import { env } from "./config/env";
import { notFound } from "./middleware/notFound";
import { errorHandler } from "./middleware/errorHandler";
import residentRoutes from "./routes/resident.routes";
import documentTypeRoutes from "./routes/documentType.routes";
import requestRoutes from "./routes/request.routes";
import dashboardRoutes from "./routes/dashboard.routes";

export const app = express();

app.use(cors({ origin: env.clientUrl }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/residents", residentRoutes);
app.use("/api/document-types", documentTypeRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use(notFound);
app.use(errorHandler);
