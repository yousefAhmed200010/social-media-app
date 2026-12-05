"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectRedis = exports.redisClient = void 0;
const chalk_1 = __importDefault(require("chalk"));
const redis_1 = require("redis");
const config_js_1 = require("../config/config.js");
exports.redisClient = (0, redis_1.createClient)({
    url: config_js_1.REDIS_URL,
    database: 0,
    RESP: 2,
});
exports.redisClient
    .on("error", (err) => {
    console.log(chalk_1.default.red("redis connection failed =>", err));
})
    .on("connect", () => {
    console.log(chalk_1.default.green("redis connection success"));
});
const connectRedis = async () => {
    if (!exports.redisClient.isOpen) {
        await exports.redisClient.connect();
    }
};
exports.connectRedis = connectRedis;
//# sourceMappingURL=redis.connection.js.map