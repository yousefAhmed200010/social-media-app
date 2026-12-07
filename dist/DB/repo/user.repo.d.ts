import type { IUser } from "../../modules/user/user.types.js";
import { BaseRepo } from "./base.repo.js";
export declare class UserRepo extends BaseRepo<IUser> {
    constructor();
    findByEmail(email: string): Promise<(import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
//# sourceMappingURL=user.repo.d.ts.map