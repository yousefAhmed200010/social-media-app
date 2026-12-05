"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginSchema = exports.signupSchema = void 0;
const zod_1 = require("zod");
const user_types_js_1 = require("./user.types.js");
exports.signupSchema = {
    body: zod_1.z.strictObject({
        fullName: zod_1.z.string(),
        email: zod_1.z.email(),
        phone: zod_1.z.string().min(10).max(15),
        password: zod_1.z.string(),
        age: zod_1.z.number(),
        gender: zod_1.z.enum(user_types_js_1.GenderEnum),
        userName: zod_1.z.string(),
        bio: zod_1.z.string().optional(),
        confirmPassword: zod_1.z.string()
    }).refine((arg) => arg.password === arg.confirmPassword, {
        error: "password mismatch",
        path: ["confirmPassword", "password"]
    }),
    params: zod_1.z.strictObject({
        name: zod_1.z.number().optional()
    })
};
exports.loginSchema = {
    body: zod_1.z.strictObject({
        password: zod_1.z.string(),
        identifier: zod_1.z.string()
    })
};
//# sourceMappingURL=user.validation.js.map