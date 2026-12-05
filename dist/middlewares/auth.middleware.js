"use strict";
// import { NextFunction, Request, Response } from "express";
// import jwt from "jsonwebtoken";
// import { redisClient } from "../DB/redis.connection.js";
// import { userModel } from "../DB/user.model.js";
// import { UnAuthorizedException } from "../utils/error.handle.js";
// import { userSessionJwtIdKey } from "../utils/redis.services.js";
// import { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } from "../config/config.js";
Object.defineProperty(exports, "__esModule", { value: true });
// export enum TokenEnum {
//   access = "access",
//   refresh = "refresh",
// }
// export const decodeToken = async ({
//   authorization,
//   tokenType = TokenEnum.access,
// }: {
//   authorization?: string;
//   tokenType?: TokenEnum;
// }) => {
//   if (!authorization || !authorization.startsWith("Bearer ")) {
//     throw new UnAuthorizedException("Invalid authorization header");
//   }
//   const token = authorization.split(" ")[1];
//   if (!token) {
//     throw new UnAuthorizedException("Token is missing");
//   }
//   const secret =
//     tokenType === TokenEnum.access
//       ? ACCESS_TOKEN_SECRET
//       : REFRESH_TOKEN_SECRET;
//   if (!secret) {
//     throw new UnAuthorizedException("Token secret is not configured");
//   }
//   let payload: jwt.JwtPayload & { email: string; _id: string; jti?: string };
//   try {
//     payload = jwt.verify(token, secret) as jwt.JwtPayload & {
//       email: string;
//       _id: string;
//       jti?: string;
//     };
//   } catch (error) {
//     throw new UnAuthorizedException("Invalid or expired token");
//   }
//   const user = await userModel.findById(payload._id);
//   if (!user) {
//     throw new UnAuthorizedException("User not found");
//   }
//   if (!user.confirmedAt) {
//     throw new UnAuthorizedException("Please confirm your account first");
//   }
//   const { jti } = payload;
//   if (!jti) {
//     throw new UnAuthorizedException("Invalid token (missing jti)");
//   }
//   const redisJti = await redisClient.get(userSessionJwtIdKey(user._id.toString(), jti));
//   if (!redisJti) {
//     throw new UnAuthorizedException("You have been logged out. Please login again");
//   }
//   return { user, jti };
// };
// export const auth = async (req: Request, res: Response, next: NextFunction) => {
//     const { authorization } = req.headers
//     const { } = await decodeToken({authorization})
// }
//# sourceMappingURL=auth.middleware.js.map