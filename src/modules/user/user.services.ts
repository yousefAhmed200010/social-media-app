import jwt from "jsonwebtoken";
import { nanoid } from "nanoid";
import { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } from "../../config/config.js";
import { redisClient } from "../../DB/redis.connection.js";
import { UserRepo } from "../../DB/repo/user.repo.js";
import { userModel } from "../../DB/user.model.js";
import { random } from "../../utils/email/createOtp.js";
import { emailTemplate } from "../../utils/email/emailTemplate.js";
import { sendEmail } from "../../utils/email/sendEmail.js";
import { BadRequestException, } from "../../utils/error.handle.js";
import { attemptsKey, confirmEmailKey, resendOtpKey, userSessionJwtIdKey } from "../../utils/redis.services.js";
import { compareHash, createHash } from "../../utils/security/hash.js";
import { ProviderEnum } from "./user.types.js";
import type { loginData, signupData } from "./user.validation.js";





export class UserService {
  public name: string = "ahmed";
 private userRepo = new UserRepo();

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
  );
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




  async  loginService({identifier, password}: loginData)  {
    const user = await this.userRepo.findOne({
        $or: [
            { email: identifier },
            { userName: identifier },
        ]
    })
    if (!user) {
       throw new BadRequestException("invalid credentials")
        }
    if (user.provider > ProviderEnum.system || !user.password) {
       throw new BadRequestException("use your provider")
     }
    const isPasswordMatch = await compareHash(password, user.password )
    if (!isPasswordMatch) {
        throw new BadRequestException("use your provider")
    }
   

    const jwtid = nanoid()

    const accessToken = jwt.sign({
        _id: user._id,
        email: user.email
    }, ACCESS_TOKEN_SECRET, {
        expiresIn: "30Min",
        jwtid
    })

    const refreshToken = jwt.sign({
        _id: user._id,
        email: user.email
    }, REFRESH_TOKEN_SECRET, {
        expiresIn: "7d",
        jwtid
    })

        await redisClient.set(userSessionJwtIdKey(user.id, jwtid), jwtid,{
            expiration:{
                type:"EX",
                value: 7 * 24 * 60 * 60
            }
        })
    return {
        data: {
            accessToken,
            refreshToken
        }
    }
}

}
