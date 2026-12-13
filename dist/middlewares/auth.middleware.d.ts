import { NextFunction, Request, Response } from "express";
import { HUser } from "../modules/user/user.types.js";
export declare enum TokenEnum {
    access = "access",
    refresh = "refresh"
}
declare module "express-serve-static-core" {
    interface Request {
        user?: HUser;
        jti?: string;
    }
}
export declare const decodeToken: ({ authorization, tokenType, }: {
    authorization?: string | undefined;
    tokenType?: TokenEnum;
}) => Promise<{
    user: import("mongoose").Document<unknown, {}, import("../modules/user/user.types.js").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../modules/user/user.types.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    };
    jti: string;
}>;
export declare const auth: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=auth.middleware.d.ts.map