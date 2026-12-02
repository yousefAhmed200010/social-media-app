
import type { IUser } from "../../modules/user/user.types.js";
import { userModel } from "../user.model.js";
import { BaseRepo } from "./base.repo.js";

export class UserRepo extends BaseRepo<IUser> { 
  constructor() {
    super(userModel);
  }

  async findByEmail(email: string) {
    return await this.model.findOne({ email });
  }
}