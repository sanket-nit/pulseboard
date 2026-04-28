import type { Request, Response } from "express";

export const sendHealthStatus = (_req: Request, res: Response) => {
    return res.send({
        'status': 'healthy'
    })
}