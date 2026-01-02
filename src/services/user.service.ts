import { userModel } from "../db/models/user.model";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { serverConfig } from "../config/index.config";
import { BadRequestError, UnauthorizedError } from "../utils/errors/app.error";
import { z } from "zod";
import { signinSchema, signupSchema } from "../validators/auth.validator";


// Derive types directly from your Zod schemas
type SignupPayload = z.infer<typeof signupSchema>;
type SigninPayload = z.infer<typeof signinSchema>;

export const signup = async (payload: SignupPayload) => {
    const { username, password } = payload;

    const existingUser = await userModel.findOne({ username });

    if (existingUser) {
        throw new BadRequestError("User already exists");
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        password: hashPassword
    });

    return {
        username: user.username,
        _id: user._id
    };
};

export const signin = async (payload: SigninPayload) => {
    const { username, password } = payload;

    const user = await userModel.findOne({ username });
    if (!user) {
        throw new UnauthorizedError("Incorrect Credentials");
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
        throw new UnauthorizedError("Incorrect Credentials");
    }

    const token = jwt.sign({
        id: user._id
    }, serverConfig.JWT_SECRET);

    return {
        token
    };
};
