import { Types } from "mongoose";
export declare enum GenderEnum {
    male = 0,
    female = 1
}
export declare enum ProviderEnum {
    system = 0,
    google = 1
}
export declare enum RoleEnum {
    user = 0,
    admin = 1
}
export interface IUser {
    _id: Types.ObjectId;
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    password?: string | undefined;
    phone?: string | undefined;
    age?: number | undefined;
    gender: GenderEnum;
    provider: ProviderEnum;
    role: RoleEnum;
    bio?: string | undefined;
    userName?: string;
    confirmedAt: Date;
    blockedAt: Date;
    profileImage?: string;
    fullname: string;
}
//# sourceMappingURL=user.types.d.ts.map