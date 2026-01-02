import { NextFunction, Request, Response } from "express";

export const pingHandler = async (req: Request, res: Response, next: NextFunction) => {
  res.json({
    message: "pong"
  })
}