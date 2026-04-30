import type { Request, Response } from "express";
import { createWebsiteInDB } from "./website.service";

export const createWebsite = async (req: Request, res: Response) => {
  const url = req.body.url;
  const website = await createWebsiteInDB({ url });
  console.log(website);

  return res.send({
    success: true,
  });
};
