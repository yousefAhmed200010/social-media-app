"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userSessionJwtIdKey = exports.userSessionJwtIdPrefixKey = exports.attemptsBlockCountKey = exports.attemptsBlockKey = exports.attemptsKey = exports.resendOtpKey = exports.confirmEmailKey = exports.userPrefix = void 0;
const userPrefix = (userId) => `users:${userId}:otp`;
exports.userPrefix = userPrefix;
const confirmEmailKey = (userId) => `${(0, exports.userPrefix)(userId)}:confirmEmail`;
exports.confirmEmailKey = confirmEmailKey;
const resendOtpKey = (userId) => `${(0, exports.userPrefix)(userId)}:resend`;
exports.resendOtpKey = resendOtpKey;
const attemptsKey = (userId) => `${(0, exports.userPrefix)(userId)}:attempts`;
exports.attemptsKey = attemptsKey;
const attemptsBlockKey = (userId) => `${(0, exports.userPrefix)(userId)}:block`;
exports.attemptsBlockKey = attemptsBlockKey;
const attemptsBlockCountKey = (userId) => `${(0, exports.userPrefix)(userId)}:blockCount`;
exports.attemptsBlockCountKey = attemptsBlockCountKey;
const userSessionJwtIdPrefixKey = (userId) => {
    return `users:${userId}:session`;
};
exports.userSessionJwtIdPrefixKey = userSessionJwtIdPrefixKey;
const userSessionJwtIdKey = (userId, jwtid) => {
    return ` ${(0, exports.userSessionJwtIdPrefixKey)(userId)}:jwtid`;
};
exports.userSessionJwtIdKey = userSessionJwtIdKey;
//# sourceMappingURL=redis.services.js.map