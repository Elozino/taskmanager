import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import userModel from "../models/user.model";
import { secret } from "../controllers/auth.controller";

// protected routes
const protect = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let token = req.headers.authorization;

    if (token && token.startsWith("Bearer")) {
      token = token.split(" ")[1];
      const decode = jwt.verify(token, secret) as {id: string};
      req.cookies.user = await userModel
        .findById(decode.id)
        .select("-password");
      next();
    } else {
      res.status(401).json({ message: "Not authorized,no token" });
    }
  } catch (error) {
    res.status(500).json({ message: "Token Failed", error });
  }
};

// admin only routes
const adminOnly = async (req: Request, res: Response, next: NextFunction) => {
  if (req.cookies.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied, admin only" });
  }
};

export { adminOnly, protect };

