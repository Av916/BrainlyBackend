import { NextFunction, Request, Response } from 'express'
import mongoose from 'mongoose'
import { InternalServerError, NotFoundError } from '../utils/errors/app.error';
import { ContentModel } from '../db/models/content.model';
import { TagModel } from '../db/models/tag.model';

export const addContent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = req.data;
        const userId = req.userId;

        if (!userId) {
            return next(new InternalServerError("User ID not found"));
        }

        const userIdObject = new mongoose.Types.ObjectId(userId);

        // Process tags: find existing tags by name or create new ones
        const tagObjectIds = await Promise.all(
            data.tags.map(async (tagName: string) => {
                // Find existing tag by name and userId, or create a new one
                const tag = await TagModel.findOneAndUpdate(
                    { name: tagName.toLowerCase().trim(), userId: userIdObject },
                    { name: tagName.toLowerCase().trim(), userId: userIdObject },
                    { upsert: true, new: true }
                );
                return tag._id;
            })
        );

        const content = await ContentModel.create({
            type: data.type,
            title: data.title,
            link: data.link,
            tags: tagObjectIds,
            userId: userIdObject
        });

        res.status(201).json({
            message: "Content created successfully",
            content: content
        });
    } catch (error) {
        next(error);
    }
}

export const getContent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.userId;

        if (!userId) {
            return next(new InternalServerError("User ID not found"));
        }


        const content = await ContentModel.find({ userId: userId })
            .populate("userId", "username")
            .populate("tags", "name");

        if (content.length === 0) {
            return next(new NotFoundError("Content is not available"));
        }

        res.json({
            success: true,
            content: content
        });
    } catch (error) {
        next(error);
    }
}