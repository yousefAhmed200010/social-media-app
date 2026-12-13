import { HydratedDocument, Types } from "mongoose";
export enum GenderEnum {
    male,
    female
}
export enum ProviderEnum {
    system,
    google
}
export enum RoleEnum {
    user,
    admin
}

  

export interface IUser {
    _id: Types.ObjectId;
  id?: string; // Mongoose virtual
    firstName: string;
    lastName: string;
    email: string;
    password?: string |undefined;
    phone?: string |undefined;
    age?: number|undefined;
    gender: GenderEnum;
    provider: ProviderEnum;
    role: RoleEnum;
    bio?: string|undefined;
    userName?: string;
    confirmedAt: Date;
    blockedAt: Date;
    deleteAt: Date;
    profileImage?: string;
    fullname: string;
}
export type HUser = HydratedDocument<IUser>