import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { Types } from "mongoose";
import userModel from "../models/user.model";
import { IUser } from "../types/user.types";
interface AuthenticatedRequest extends Request {
  user?: IUser;
}

export const secret = process.env.JWT_SECRET as string;
const generateToken = (userId: Types.ObjectId) => {
  return jwt.sign({ id: userId }, secret, {
    expiresIn: "30d",
  });
};

const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(password, salt);
  return hashPassword;
};

const registerUser = async (req: Request, res: Response) => {
  try {
    const { email, password, name, profileImageUrl, adminInviteToken } =
      req.body;

    // check if user already exist
    const userExist = await userModel.findOne({ email });
    if (userExist) {
      res.status(400).json({ message: "User already exist" });
      return;
    }

    // determine user role and assign if the token is correct
    let role = "member";
    if (
      adminInviteToken &&
      adminInviteToken === process.env.ADMIN_INVITE_TOKEN
    ) {
      role = "admin";
    }

    const hashedPassword = await hashPassword(password);
    // create new user
    const user = await userModel.create({
      name,
      email,
      password: hashedPassword,
      profileImageUrl,
      role,
    });

    user.save();

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      profileImageUrl: user.profileImageUrl,
      token: generateToken(user._id),
      role: user?.role,
    });
    return;
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
    return;
  }
};

const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      res.status(401).json({ message: "Invalid email or password" });
      return;
    } else {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        res.status(401).json({ message: "Invalid email or password" });
      }
      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImageUrl: user.profileImageUrl,
        token: generateToken(user._id),
        role: user?.role,
      });
      return;
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
    return;
  }
};

const getUserProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?._id;
    const user = await userModel.findById(userId).select("-password");

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    } else {
      res.status(200).json(user);
      return;
    }
  } catch (error) {
    res.status(500).json({ message: "Server error from getUserProfile", error });
    return;
  }
};

const updateUserProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?._id;
    const user = await userModel.findById(userId);
    const { name, email, password, profileImageUrl } = req.body;
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    } else {
      if (email && email !== user.email) {
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
          res.status(400).json({ message: "Email is already in use" });
          return;
        }
      }

      user.name = name || user.name;
      user.email = email || user.email;
      user.profileImageUrl = profileImageUrl || user.profileImageUrl;
      user.password = password ? await hashPassword(password) : user.password;

      const updatedUser = await user.save();

      res.status(200).json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        profileImageUrl: updatedUser.profileImageUrl,
        token: generateToken(updatedUser._id),
        role: updatedUser?.role,
      });
      return;
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
    return;
  }
};

export { getUserProfile, loginUser, registerUser, updateUserProfile };
