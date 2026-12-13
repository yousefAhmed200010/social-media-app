"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = exports.decodeToken = exports.TokenEnum = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_js_1 = require("../config/config.js");
const redis_connection_js_1 = require("../DB/redis.connection.js");
const user_model_js_1 = require("../DB/user.model.js");
const error_handle_js_1 = require("../utils/error.handle.js");
const redis_services_js_1 = require("../utils/redis.services.js");
var TokenEnum;
(function (TokenEnum) {
    TokenEnum["access"] = "access";
    TokenEnum["refresh"] = "refresh";
})(TokenEnum || (exports.TokenEnum = TokenEnum = {}));
const decodeToken = async ({ authorization, tokenType = TokenEnum.access, }) => {
    if (!authorization || !authorization.startsWith("Bearer ")) {
        throw new error_handle_js_1.UnAuthorizedException("Invalid authorization header");
    }
    const token = authorization.split(" ")[1];
    if (!token) {
        throw new error_handle_js_1.UnAuthorizedException("Token is missing");
    }
    const secret = tokenType === TokenEnum.access
        ? config_js_1.ACCESS_TOKEN_SECRET
        : config_js_1.REFRESH_TOKEN_SECRET;
    if (!secret) {
        throw new error_handle_js_1.UnAuthorizedException("Token secret is not configured");
    }
    let payload;
    try {
        payload = jsonwebtoken_1.default.verify(token, secret);
    }
    catch (error) {
        throw new error_handle_js_1.UnAuthorizedException("Invalid or expired token");
    }
    const user = await user_model_js_1.userModel.findById(payload._id);
    if (!user) {
        throw new error_handle_js_1.UnAuthorizedException("User not found");
    }
    if (!user.confirmedAt) {
        throw new error_handle_js_1.UnAuthorizedException("Please confirm your account first");
    }
    const { jti } = payload;
    if (!jti) {
        throw new error_handle_js_1.UnAuthorizedException("Invalid token (missing jti)");
    }
    const redisJti = await redis_connection_js_1.redisClient.get((0, redis_services_js_1.userSessionJwtIdKey)(user._id.toString(), jti));
    if (!redisJti) {
        throw new error_handle_js_1.UnAuthorizedException("You have been logged out. Please login again");
    }
    return { user, jti };
};
exports.decodeToken = decodeToken;
const auth = async (req, res, next) => {
    const { authorization } = req.headers;
    const { jti, user } = await (0, exports.decodeToken)({ authorization });
    req.user = user;
    req.jti = jti;
};
exports.auth = auth;
//# sourceMappingURL=auth.middleware.js.map