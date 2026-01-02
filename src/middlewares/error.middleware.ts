import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors/app.error";

// app error handler 
export const appErrorHandler = (err: AppError, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Something went wrong";

  res.status(statusCode).json({
    success: false,
    message: message
  })
}

export const genericErrorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.log(err)

  res.status(500).json({
    success: false,
    message: "something went wrong"
  })
}
