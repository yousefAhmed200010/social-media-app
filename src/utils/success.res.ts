import { NextFunction, Request, Response, } from "express";


export const successRes = (
  handler: (req: Request, res: Response, next?: NextFunction) => Promise<{
    data?: Object;
    status?: number;
    msg?: string;
  }>
) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const { data = {}, msg = "Done", status = 200 } = await handler(req, res, next);
    return res.status(status).json({
      data,
      msg,
      status,
      timestamp: new Date(Date.now()),
    });
  };
};