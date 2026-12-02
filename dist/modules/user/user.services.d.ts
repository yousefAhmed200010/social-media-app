import type { signupData } from "./user.validation.js";
export declare const signup: (data: signupData) => Promise<{
    data: {
        user: import("mongoose").Document<unknown, {}, import("./user.types.js").IUser, {
            id: string;
        }, import("mongoose").DefaultSchemaOptions> & Omit<import("./user.types.js").IUser & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }, "id"> & import("mongoose").HydratedDocumentOverrides<{
            id: string;
        }>;
    };
}>;
//# sourceMappingURL=user.services.d.ts.map