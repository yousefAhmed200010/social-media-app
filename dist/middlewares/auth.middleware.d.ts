import { NextFunction, Response } from "express";
import { IRequest } from "../utils/errorhanding/types.js";
export declare enum TokenEnum {
    access = "access",
    refresh = "refresh"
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
export declare const auth: (req: IRequest, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=auth.middleware.d.ts.map