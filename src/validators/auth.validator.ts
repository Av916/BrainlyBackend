import { z } from "zod";

export const signupSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters"),
    password: z.string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[a-z]/, "Must contain one lowercase letter")
        .regex(/[A-Z]/, "Must contain one uppercase letter")
        .regex(/[0-9]/, "Must contain at least one number")
        .regex(/[@$!%*?&#]/, "Must contain at least one special character"),
});

export const signinSchema = z.object({
    username: z.string(),
    password: z.string()
})
