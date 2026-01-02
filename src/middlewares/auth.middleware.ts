/// <reference path="../types/express.d.ts" />
import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../utils/errors/app.error";
import jwt, { JwtPayload } from "jsonwebtoken";
import { serverConfig } from "../config/index.config";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization;

    if (!token) {
        return next(new UnauthorizedError("Authorization header is missing"));
    }

    try {
        const decoded = jwt.verify(token, serverConfig.JWT_SECRET) as JwtPayload & { id: string };
        req.userId = decoded.id;

        next();
    } catch (error) {
        return next(new UnauthorizedError("Invalid or expired token"));
    }
}

