import { redisClient } from "../../models/redis.connection.js";
import { userModel } from "../../models/user.model.js";
import { random } from "../../utils/email/createOtp.js";
import { emailTemplate } from "../../utils/email/emailTemplate.js";
import { sendEmail } from "../../utils/email/sendEmail.js";
import { attemptsKey, confirmEmailKey, resendOtpKey } from "../../utils/redis.services.js";
import { createHash } from "../../utils/security/hash.js";
export const signup = async (data) => {
    const isExist = await userModel.findOne({
        $or: [
            { email: data.email },
            { userName: data.userName }
        ]
    });
    if (isExist) {
        // return errorRes({
        //     msg:`${isExist.email == email ? "email": "username"} already exist`,
        //     statusCode:400
        // })
        throw new Error('adc');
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
    sendEmail({
        to: data.email,
        subject: "Confirm Email",
        html: emailTemplate({
            otp,
            subject: "Confirm Email"
        })
    });
    const redisKey = confirmEmailKey(user.id);
    await redisClient.set(redisKey, await createHash(otp), {
        expiration: {
            type: "EX",
            value: 5 * 60,
        },
    });
    await redisClient.set(resendOtpKey(user.id), 0, {
        expiration: {
            type: "EX",
            value: 60,
        },
    });
    await redisClient.incr(attemptsKey(user.id));
    return {
        data: {
            user
        }
    };
};
//# sourceMappingURL=user.services.js.map