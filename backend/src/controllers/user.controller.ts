import { Request, Response } from "express";
import taskModel from "../models/task.model";
import userModel from "../models/user.model";

const getAllUsers = async (_req: Request, res: Response) => {
  try {
    // get all users from the db and exclude the password field
    const users = await userModel.find({}).select("-password").sort({ createdAt: -1 });

    // add task count to each user
    const userWithTaskCount = await Promise.all(
      users?.map(async (user) => {
        const pendingTasks = await taskModel.countDocuments({
          assignedTo: user?._id,
          status: "Pending",
        });
        const inProgressTasks = await taskModel.countDocuments({
          assignedTo: user?._id,
          status: "In Progress",
        });
        const completedTasks = await taskModel.countDocuments({
          assignedTo: user?._id,
          status: "Completed",
        });

        return {
          ...user.toObject(), // Include all existing user data
          pendingTasks,
          inProgressTasks,
          completedTasks,
        };
      })
    );

    res.status(200).json(userWithTaskCount);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await userModel.findById(req.params.id).select("-password");
    if (!user) {
      res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
const deleteUser = async (req: Request, res: Response) => {
  try {
    const user = await userModel.findByIdAndDelete(req.params.id);
    if (!user) {
      res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

const updateUserRole = async (req: Request, res: Response) => {
  try {
    const { role } = req.body;

    if (!["admin", "member"].includes(role)) {
      res.status(400).json({ message: "Invalid user role" });
      return;
    }

    const user = await userModel.findById(req.params.id).select("-password");

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    user.role = role;
    const updatedUser = await user.save();

    res.status(200).json({
      message:
        role === "admin"
          ? "Admin access granted successfully"
          : "Admin access removed successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export { getAllUsers, getUserById, deleteUser, updateUserRole };
