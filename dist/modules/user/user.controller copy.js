"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routes = void 0;
const express_1 = require("express");
const auth_middleware_js_1 = require("../../middlewares/auth.middleware.js");
const success_res_js_1 = require("../../utils/success.res.js");
const user_services_js_1 = require("./user.services.js");
const router = (0, express_1.Router)();
exports.routes = {
    base: "/users",
    signup: "/signup",
    login: "/login",
    profile: "/me"
};
router.get("/", (req, res) => {
    res.status(200).json({
        msg: "user module"
    });
});
router.post(exports.routes.login, (0, success_res_js_1.successRes)(async (req, res) => {
    const { identifier, password } = req.body;
    const { data } = await userService.loginService({ identifier, password });
    return {
        data,
    };
}));
const userService = new user_services_js_1.UserService();
router.post(exports.routes.signup, (0, success_res_js_1.successRes)(async (req, res) => {
    const { body } = req;
    const { data } = await userService.signupService(body);
    return { data };
}));
router.get(exports.routes.profile, auth_middleware_js_1.auth, (0, success_res_js_1.successRes)(async (req, res) => {
    const { user, jti } = req;
    return {
        data: user
    };
}));
exports.default = router;
//# sourceMappingURL=user.controller%20copy.js.map