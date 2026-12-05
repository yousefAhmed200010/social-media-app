import { NextFunction, Request, Response } from "express";
interface HandlerRet {
    data?: object;
    status?: number;
    msg?: string;
}
export declare const successRes: (handler: (req: Request, res: Response, // ← was Request (wrong)
next?: NextFunction) => Promise<HandlerRet> | HandlerRet) => (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export {};
//# sourceMappingURL=success.res.d.ts.map