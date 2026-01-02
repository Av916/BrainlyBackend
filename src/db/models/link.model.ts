import { model, Schema, Document, Types } from 'mongoose'

interface ILink extends Document {
    hash: string;
    userId: Types.ObjectId
}

const LinkSchema = new Schema<ILink>({
    hash: String,
    userId: {
        type: Types.ObjectId,
        required: true
    }
})

export const LinkModel = model<ILink>('Links', LinkSchema)