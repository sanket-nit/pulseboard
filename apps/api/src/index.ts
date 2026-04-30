import express from "express";
import healthRouter from "./modules/health/health.route";
import websiteRouter from "./modules/website/website.route";
const app = express();

app.use(express.json());

app.use("/api/v1", healthRouter);
app.use("/api/v1", websiteRouter);

export default app;
