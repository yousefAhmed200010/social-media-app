import { z } from "zod"
import { GenderEnum } from "./user.types.js"

export const signupSchema = {
    body: z.strictObject({
        fullName: z.string(),
        email: z.email(),
        phone: z.string().min(10).max(15),
        password: z.string(),
        age: z.number(),
        gender: z.enum(GenderEnum),
        userName: z.string(),
        bio: z.string().optional(),
        confirmPassword: z.string()
    }).refine((arg) => arg.password === arg.confirmPassword, {
        error: "password mismatch",
        path: ["confirmPassword", "password"]
    }),
    params: z.strictObject({
        name:z.number().optional()
    })
}
export const loginSchema = {
    body: z.strictObject({
        password: z.string(),
        identifier:z.string()
    })
}
export type loginData = z.infer<typeof loginSchema.body>
export type signupData = z.infer<typeof signupSchema.body>
export type signupParams = z.infer<typeof signupSchema.params>