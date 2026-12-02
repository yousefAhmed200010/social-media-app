import express from 'express';
import { PORT } from './config/config.js';
import { DBConnction } from './models/mongo.connection.js';
import { redisClient } from './models/redis.connection.js'; // ← add this
import userRouter, { routes as userRoutes } from './modules/user/user.controller.js';
const app = express();
app.use(express.json());
app.use(userRoutes.base, userRouter);
app.get('/', (req, res) => {
    res.status(200).json({
        msg: "social media app"
    });
});
app.use(userRoutes.base, userRouter);
async function startServer() {
    try {
        // Connect MongoDB
        await DBConnction();
        // Connect Redis
        await redisClient.connect();
        console.log("Redis connected successfully");
        // Start the server
        app.listen(PORT, () => {
            console.log(`server is running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error("Failed to start server:", error);
    }
}
startServer();
//# sourceMappingURL=index.js.map