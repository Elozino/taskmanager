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
      const decode = jwt.verify(token, secret) as { id: string };
      const user = await userModel.findById(decode.id).select("-password");
      if (!user) {
        res.status(404).json({ message: "User not found" });
      }
      (req as any).user = user;
      next();
    } else {
      res.status(401).json({ message: "Not authorized,no token" });
      return;
    }
  } catch (error) {
    res.status(500).json({ message: "Token Failed", error });
    return
  }
};

// admin only routes
const adminOnly = async (req: Request, res: Response, next: NextFunction) => {
  const user = (req as any).user;

  if (user?.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied, admin only" });
  }
};

export { adminOnly, protect };
