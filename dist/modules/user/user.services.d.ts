import type { loginData, signupData } from "./user.validation.js";
export declare class UserService {
    name: string;
    private userRepo;
    constructor();
    signupService(data: signupData): Promise<{
        data: {
            user: import("mongoose").Document<unknown, {}, import("./user.types.js").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("./user.types.js").IUser & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            } & {
                id: string;
            };
        };
    }>;
    loginService({ identifier, password }: loginData): Promise<{
        data: {
            accessToken: string;
            refreshToken: string;
        };
    }>;
}
//# sourceMappingURL=user.services.d.ts.map