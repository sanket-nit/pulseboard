import { Router } from "express";
import { sendHealthStatus } from "./health.controller";

const healthRouter = Router()

healthRouter.get('/health', sendHealthStatus)

export default healthRouter