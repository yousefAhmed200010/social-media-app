"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DBConnction = void 0;
const chalk_1 = __importDefault(require("chalk"));
const mongoose_1 = __importDefault(require("mongoose"));
const config_js_1 = require("../../config/config.js");
const DBConnction = () => {
    return mongoose_1.default.connect(config_js_1.MONGO_URL).then(() => {
        console.log(chalk_1.default.green("DB connected successfully"));
    })
        .catch(err => {
        console.log(chalk_1.default.red("DB connection failed=>", err));
    });
};
exports.DBConnction = DBConnction;
//# sourceMappingURL=mongo.connection.js.map