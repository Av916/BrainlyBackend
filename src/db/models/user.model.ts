import mongoose, { Document } from "mongoose"

interface IUser extends Document {
    username: string;
    password: string;

}

const userSchema = new mongoose.Schema<IUser>({
    username: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    }
})



export const userModel = mongoose.model<IUser>('User', userSchema)
