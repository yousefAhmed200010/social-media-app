"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const nanoid_1 = require("nanoid");
const config_js_1 = require("../../config/config.js");
const redis_connection_js_1 = require("../../DB/redis.connection.js");
const user_repo_js_1 = require("../../DB/repo/user.repo.js");
const user_model_js_1 = require("../../DB/user.model.js");
const createOtp_js_1 = require("../../utils/email/createOtp.js");
const emailTemplate_js_1 = require("../../utils/email/emailTemplate.js");
const sendEmail_js_1 = require("../../utils/email/sendEmail.js");
const error_handle_js_1 = require("../../utils/error.handle.js");
const redis_services_js_1 = require("../../utils/redis.services.js");
const hash_js_1 = require("../../utils/security/hash.js");
const user_types_js_1 = require("./user.types.js");
class UserService {
    name = "ahmed";
    userRepo = new user_repo_js_1.UserRepo();
    constructor() { }
    async signupService(data) {
        console.log({ this: this });
        const isExist = await user_model_js_1.userModel.findOne({
            $or: [
                { email: data.email },
                { userName: data.userName },
            ],
        });
        if (isExist) {
            // Prefer a more specific exception than NotFoundException
            throw new error_handle_js_1.BadRequestException(`${isExist.email === data.email ? "email" : "username"} already exists`);
        }
        const user = await user_model_js_1.userModel.create({
            fullname: data.fullName,
            email: data.email,
            password: await (0, hash_js_1.createHash)(data.password),
            gender: data.gender,
            phone: data.phone,
            bio: data.bio,
            age: data.age,
            userName: data.userName,
        });
        const otp = (0, createOtp_js_1.random)();
        // Send email (fire-and-forget is fine, but consider awaiting if you want to catch failures)
        (0, sendEmail_js_1.sendEmail)({
            to: data.email,
            subject: "Confirm Email",
            html: (0, emailTemplate_js_1.emailTemplate)({
                otp,
                subject: "Confirm Email",
            }),
        });
        const redisKey = (0, redis_services_js_1.confirmEmailKey)(user.id);
        await redis_connection_js_1.redisClient.set(redisKey, await (0, hash_js_1.createHash)(otp), {
            expiration: {
                type: "EX",
                value: 5 * 60, // 5 minutes
            },
        });
        await redis_connection_js_1.redisClient.set((0, redis_services_js_1.resendOtpKey)(user.id), 0, {
            expiration: {
                type: "EX",
                value: 60, // 1 minute
            },
        });
        await redis_connection_js_1.redisClient.incr((0, redis_services_js_1.attemptsKey)(user.id));
        return {
            data: {
                user,
            },
        };
    }
    async loginService({ identifier, password }) {
        const user = await this.userRepo.findOne({
            $or: [
                { email: identifier },
                { userName: identifier },
            ]
        });
        if (!user) {
            throw new error_handle_js_1.BadRequestException("invalid credentials");
        }
        if (user.provider > user_types_js_1.ProviderEnum.system || !user.password) {
            throw new error_handle_js_1.BadRequestException("use your provider");
        }
        const isPasswordMatch = await (0, hash_js_1.compareHash)(password, user.password);
        if (!isPasswordMatch) {
            throw new error_handle_js_1.BadRequestException("use your  provider");
        }
        const jwtid = (0, nanoid_1.nanoid)();
        const accessToken = jsonwebtoken_1.default.sign({
            _id: user._id,
            email: user.email
        }, config_js_1.ACCESS_TOKEN_SECRET, {
            expiresIn: "30Min",
            jwtid
        });
        const refreshToken = jsonwebtoken_1.default.sign({
            _id: user._id,
            email: user.email
        }, config_js_1.REFRESH_TOKEN_SECRET, {
            expiresIn: "7d",
            jwtid
        });
        await redis_connection_js_1.redisClient.set((0, redis_services_js_1.userSessionJwtIdKey)(user.id, jwtid), jwtid, {
            expiration: {
                type: "EX",
                value: 7 * 24 * 60 * 60
            }
        });
        return {
            data: {
                accessToken,
                refreshToken
            }
        };
    }
}
exports.UserService = UserService;
//# sourceMappingURL=user.services.js.map