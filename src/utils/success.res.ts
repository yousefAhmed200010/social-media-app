import { NextFunction, Request, Response, } from "express";


// export const successRes = (
//   handler: (req: Request, res: Response, next?: NextFunction) => Promise<{
//     data?: Object;
//     status?: number;
//     msg?: string;
//   }>
// ) => {
//   return async (req: Request, res: Response, next: NextFunction) => {
//     const { data = {}, msg = "Done", status = 200 } = await handler(req, res, next);
//     return res.status(status).json({
//       data,
//       msg,
//       status,
//       timestamp: new Date(Date.now()),
//     });
//   };
// };
interface HandlerRet <T=object >{
  data?: T;
  status?: number;
  msg?: string;
}

export const successRes =<T=object> (
  handler: (
    req: Request,
    res: Response,          // ← was Request (wrong)
    next?: NextFunction
  ) => Promise<HandlerRet<T>> | HandlerRet<T>      
) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await handler(req, res, next);
      const { data = {}, msg = "Done", status = 200 } = result || {};

      return res.status(status).json({
        data,
        status,
        msg,
        timestamp: new Date(),
      });
    } catch (error) {
      next(error);
    }
  };
};