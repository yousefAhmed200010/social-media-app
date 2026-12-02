import { z } from "zod";
import { GenderEnum } from "./user.types.js";
export declare const signupSchema: {
    body: z.ZodObject<{
        fullName: z.ZodString;
        email: z.ZodEmail;
        phone: z.ZodString;
        password: z.ZodString;
        age: z.ZodNumber;
        gender: z.ZodEnum<typeof GenderEnum>;
        userName: z.ZodString;
        bio: z.ZodOptional<z.ZodString>;
        confirmPassword: z.ZodString;
    }, z.core.$strict>;
    params: z.ZodObject<{
        name: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
};
export type signupData = z.infer<typeof signupSchema.body>;
export type signupParams = z.infer<typeof signupSchema.params>;
//# sourceMappingURL=user.validation.d.ts.map