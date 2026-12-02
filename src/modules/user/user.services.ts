import { redisClient } from "../../DB/redis.connection.js";
import { UserRepo } from "../../DB/repo/user.repo.js";
import { userModel } from "../../DB/user.model.js";
import { random } from "../../utils/email/createOtp.js";
import { emailTemplate } from "../../utils/email/emailTemplate.js";
import { sendEmail } from "../../utils/email/sendEmail.js";
import { BadRequestException, } from "../../utils/error.handle.js";
import { attemptsKey, confirmEmailKey, resendOtpKey } from "../../utils/redis.services.js";
import { createHash } from "../../utils/security/hash.js";
import type { signupData } from "./user.validation.js";





export class UserService {
  public name: string = "ahmed";
  userRepo = new UserRepo();

  constructor() {}

  async signupService(data: signupData) {
    console.log({ this: this });

    const isExist = await userModel.findOne({
      $or: [
        { email: data.email },
        { userName: data.userName },
      ],
    });

    if (isExist) {
      // Prefer a more specific exception than NotFoundException
      throw new BadRequestException(
        `${isExist.email === data.email ? "email" : "username"} already exists`
      );7777
    }

    const user = await userModel.create({
      fullname: data.fullName,
      email: data.email,
      password: await createHash(data.password),
      gender: data.gender,
      phone: data.phone,
      bio: data.bio,
      age: data.age,
      userName: data.userName,
    });

    const otp = random();

    // Send email (fire-and-forget is fine, but consider awaiting if you want to catch failures)
    sendEmail({
      to: data.email,
      subject: "Confirm Email",
      html: emailTemplate({
        otp,
        subject: "Confirm Email",
      }),
    });

    const redisKey = confirmEmailKey(user.id);

    await redisClient.set(redisKey, await createHash(otp), {
      expiration: {
        type: "EX",
        value: 5 * 60, // 5 minutes
      },
    });

    await redisClient.set(resendOtpKey(user.id), 0, {
      expiration: {
        type: "EX",
        value: 60, // 1 minute
      },
    });

    await redisClient.incr(attemptsKey(user.id));

    return {
      data: {
        user,
      },
    };
  }
}
