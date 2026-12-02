import { Router } from "express";
import { signup } from "./user.services.js";
const router = Router();
export const routes = {
    base: "/users",
    signup: "/signup"
};
router.post(routes.signup, async (req, res) => {
    const { body } = req;
    const { data } = await signup(body);
    res.json({
        msg: "Done"
    });
});
router.get("/", (req, res) => {
    res.status(200).json({
        msg: "user module"
    });
});
export default router;
//# sourceMappingURL=user.controller.js.map