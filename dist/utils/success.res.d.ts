import { NextFunction, Request, Response } from "express";
interface HandlerRet<T = object> {
    data?: T;
    status?: number;
    msg?: string;
}
export declare const successRes: <T = object>(handler: (req: Request, res: Response, // ← was Request (wrong)
next?: NextFunction) => Promise<HandlerRet<T>> | HandlerRet<T>) => (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export {};
//# sourceMappingURL=success.res.d.ts.map