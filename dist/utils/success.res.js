"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.successRes = void 0;
const successRes = (handler) => {
    return async (req, res, next) => {
        try {
            const result = await handler(req, res, next);
            const { data = {}, msg = "Done", status = 200 } = result || {};
            return res.status(status).json({
                data,
                status,
                msg,
                timestamp: new Date(),
            });
        }
        catch (error) {
            next(error);
        }
    };
};
exports.successRes = successRes;
//# sourceMappingURL=success.res.js.map