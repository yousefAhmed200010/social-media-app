"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_js_1 = require("./config/config.js");
const mongo_connection_js_1 = require("./DB/models/mongo.connection.js");
const redis_connection_js_1 = require("./DB/redis.connection.js");
const user_model_js_1 = require("./DB/user.model.js");
const user_controller_copy_js_1 = __importStar(require("./modules/user/user.controller copy.js"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(user_controller_copy_js_1.routes.base, user_controller_copy_js_1.default);
app.get('/', (req, res) => {
    res.status(200).json({
        msg: "social media app"
    });
});
app.get("/hooks", async (req, res) => {
    // const user = new userModel({
    //   fullname: "yousef ahmed",
    //   email: "youefah@gmail.com",
    //   password: "yousef@123",
    //   userName: "asdwadas",
    //   phone:"01553512492"
    // const user = await userModel.findById("")
    // if (!user) {
    //   throw new NotFoundException()
    // }
    // console.log({ user })
    // await user.save()
    const users = await user_model_js_1.userModel.aggregate([{
            $match: {
                email: {
                    $exists: true
                }
            }
        }]);
    res.json({ mag: "Done" });
});
app.use(user_controller_copy_js_1.routes.base, user_controller_copy_js_1.default);
app.use("/uploads", express_1.default.static("/uploads"));
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        statusCode,
        message: err.message || "Internal Server Error",
    });
});
async function startServer() {
    try {
        // Connect MongoDB
        await (0, mongo_connection_js_1.DBConnction)();
        // Connect Redis
        await redis_connection_js_1.redisClient.connect();
        console.log("Redis connected successfully");
        // Start the server
        app.listen(config_js_1.PORT, () => {
            console.log(`server is running on port ${config_js_1.PORT}`);
        });
    }
    catch (error) {
        console.error("Failed to start server:", error);
    }
}
startServer();
//# sourceMappingURL=index.js.map