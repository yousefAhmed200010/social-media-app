import { NextFunction, Request, Response, Router } from "express";
import { successRes } from "../../utils/success.res.js";
import { UserService } from "./user.services.js";

const router = Router();

export const routes = {
    base: "/users",
    signup: "/signup"
};

router.get("/", (req, res) => {
    res.status(200).json({
        msg: "user module"
    });
});

const userService = new UserService();

router.post(
    routes.signup,
    successRes(async (req: Request, res: Response, next: NextFunction) => {
        const { body } = req;
        const {data} = await userService.signupService(body);
        return { data };
    })
);
export default router;