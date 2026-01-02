import { Document, model, Schema, Types } from 'mongoose'


interface IContent extends Document {
    type: string;
    link: string;
    title: string;
    tags: Types.ObjectId[],
    userId: Types.ObjectId
}

const ContentSchema = new Schema({
    type: { type: String, required: true, enum: ["document", "tweet", "youtube", "link"] },
    title: { type: String, required: true },
    link: { type: String, required: true },
    tags: [{ type: Types.ObjectId, ref: "Tag" }],
    userId: {
        type: Types.ObjectId,
        ref: "User",
        required: true
    },
});

export const ContentModel = model<IContent>('Content', ContentSchema)