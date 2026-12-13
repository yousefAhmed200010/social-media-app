import { Router } from "express";
import { auth } from "../../middlewares/auth.middleware.js";
import { IRequest } from "../../utils/errorhanding/types.js";
import { successRes } from "../../utils/success.res.js";
import { UserService } from "./user.services.js";
import { HUser } from "./user.types.js";

const router = Router();

export const routes = {
    base: "/users",
    signup: "/signup",
    login: "/login",
    profile:"/me"
};

router.get("/", (req, res) => {
    res.status(200).json({
        msg: "user module"
    });
});


router.post(routes.login, successRes(
    async (req, res) => {
        const { identifier, password } = req.body
         const { data } = await userService.loginService({identifier,password});

        return {
            data,
            
        }
    }
))








const userService = new UserService();

router.post(routes.signup, successRes(async (req, res) => {
  const { body } = req;
  const { data } = await userService.signupService(body);
  return { data };
}));

router.get(routes.profile, auth, successRes<HUser|undefined>(async (req, res) => {
    const { user, jti } = req as IRequest
    return {
        data:  user as HUser
        
    }
}))

export default router;