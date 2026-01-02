import { Document, model, Schema, Types } from 'mongoose'

interface ITag extends Document {
    name: string;
    userId: Types.ObjectId;
}

const TagSchema = new Schema({
    name: { type: String, required: true },
    userId: {
        type: Types.ObjectId,
        ref: "User",
        required: true
    },
}, {
    timestamps: true
});

// Create compound index to ensure unique tag names per user
TagSchema.index({ name: 1, userId: 1 }, { unique: true });

export const TagModel = model<ITag>('Tag', TagSchema);

