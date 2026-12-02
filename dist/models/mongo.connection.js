import chalk from "chalk";
import mongoose from "mongoose";
import { MONGO_URL } from "../config/config.js";
export const DBConnction = () => {
    return mongoose.connect(MONGO_URL).then(() => {
        console.log(chalk.green("DB connected successfully"));
    })
        .catch(err => {
        console.log(chalk.red("DB connection failed=>", err));
    });
};
//# sourceMappingURL=mongo.connection.js.map