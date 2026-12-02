import chalk from "chalk";
import { createClient } from "redis";
import { REDIS_URL } from "../config/config.js";
export const redisClient = createClient({
    url: REDIS_URL,
    database: 0,
    RESP: 2,
});
redisClient
    .on("error", (err) => {
    console.log(chalk.red("redis connection failed =>", err));
})
    .on("connect", () => {
    console.log(chalk.green("redis connection success"));
});
export const connectRedis = async () => {
    if (!redisClient.isOpen) {
        await redisClient.connect();
    }
};
//# sourceMappingURL=redis.connection.js.map