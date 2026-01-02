import { NextFunction, Request, Response } from "express";
import { userModel } from "../db/models/user.model";
import { NotFoundError } from "../utils/errors/app.error";

export const meController = async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.userId;
    const user = await userModel.findOne({ _id: userId })

    if (!user) {
        next(new NotFoundError("user not found"))
        return;
    }

    res.json({
        userId: userId,
        username: user.username,
    })


}