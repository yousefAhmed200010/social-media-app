import express, { type NextFunction, type Request, type Response } from 'express';
import { PORT } from './config/config.js';
import { DBConnction } from './DB/models/mongo.connection.js';
import { redisClient } from './DB/redis.connection.js';
import { userModel } from './DB/user.model.js';
import userRouter, { routes as userRoutes } from './modules/user/user.controller copy.js';
import { type IError } from './utils/error.handle.js';

const app = express();

app.use(express.json())

app.use(userRoutes.base, userRouter);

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
  const users = await userModel.aggregate([{
    $match: {
      email: {
        $exists:true
      
    }
  }
}])
  res.json({mag:"Done"})
  })


app.use(userRoutes.base, userRouter);
app.use("/uploads", express.static("/uploads"))
app.use((err: IError, req: Request, res: Response, next: NextFunction) => {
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
    await DBConnction();

    // Connect Redis
    await redisClient.connect();
    console.log("Redis connected successfully");

    // Start the server
    app.listen(PORT, () => {
      console.log(`server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
}

startServer();