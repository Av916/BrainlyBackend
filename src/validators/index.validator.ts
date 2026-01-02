import { NextFunction, Request, Response } from "express";
import { ZodObject } from 'zod'
import { BadRequestError } from "../utils/errors/app.error";
import logger from "../config/logger.config";

export const validateRequestBody = (schema: ZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {

      const error = result.error;
      const errorMessages = error.issues.map((err) => {
        const path = err.path.length > 0 ? err.path.join('.') : 'root';
        return `${path}: ${err.message}`;
      }).join(', ');
      next(new BadRequestError(`Invalid Request Body: ${errorMessages}`))
      return;
    }

    logger.info("valid request schema")
    req.data = result.data;
    next();

  }
}