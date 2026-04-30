import { Router } from "express";
import { createWebsite } from "./website.controller";

const websiteRouter = Router();

websiteRouter.post("/website", createWebsite);

export default websiteRouter;
