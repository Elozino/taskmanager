import { Request, Response } from "express";
import { Types } from "mongoose";
import taskModel from "../models/task.model";
import { IUser } from "../types/user.types";

const getDashboardData = async (req: Request, res: Response) => {
  try {
    const totalTasks = await taskModel.countDocuments();
    const pendingTasks = await taskModel.countDocuments({ status: "Pending" });
    const overdueTasks = await taskModel.countDocuments({
      status: { $in: ["Completed"] },
      dueDate: { $lt: new Date() },
    });
    const completedTasks = await taskModel.countDocuments({
      status: "Completed",
    });
    const taskStatus = ["In Progress", "Pending", "Completed"];

    const taskDistributionRow = await taskModel.aggregate([
      // { $match: { status: { $in: taskStatus } } },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);
    const taskDistribution = taskStatus.reduce(
      (acc: Record<string, number>, status) => {
        const formattedKey = status.replace(/\s+/g, "");
        acc[formattedKey] =
          taskDistributionRow.find((row) => row._id === status)?.count || 0;
        return acc;
      },
      {}
    );

    taskDistribution["All"] = totalTasks;

    const taskPriorities = ["Low", "Medium", "High"];

    const taskPriorityDistribution = await taskModel.aggregate([
      {
        $group: {
          _id: "$priority",
          count: { $sum: 1 },
        },
      },
    ]);

    const taskPriorityLevels = taskPriorities.reduce(
      (acc: Record<string, number>, priority) => {
        const formattedKey = priority.replace(/\s+/g, "");
        acc[formattedKey] =
          taskPriorityDistribution.find((row) => row._id === priority)?.count ||
          0;
        return acc;
      },
      {}
    );

    const recentTasks = await taskModel
      .find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select("title status priority dueDate createdAt");

    res.status(200).json({
      statistics: {
        totalTasks,
        pendingTasks,
        overdueTasks,
        completedTasks,
      },
      chart: {
        taskDistribution,
        taskPriorityLevels,
      },
      recentTasks,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

interface AuthenticatedRequest extends Request {
  user?: IUser;
}
const getUserDashboardData = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req?.user?._id;

    const totalTasks = await taskModel.countDocuments({ assignedTo: userId });
    const pendingTasks = await taskModel.countDocuments({
      assignedTo: userId,
      status: "Pending",
    });
    const overdueTasks = await taskModel.countDocuments({
      assignedTo: userId,
      status: { $in: ["Completed"] },
      dueDate: { $lt: new Date() },
    });
    const completedTasks = await taskModel.countDocuments({
      assignedTo: userId,
      status: "Completed",
    });

    const taskStatus = ["In Progress", "Pending", "Completed"];

    const taskDistributionRow = await taskModel.aggregate([
      { $match: { assignedTo: userId } },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const taskDistribution = taskStatus.reduce(
      (acc: Record<string, number>, status) => {
        const formattedKey = status.replace(/\s+/g, "");
        acc[formattedKey] =
          taskDistributionRow.find((row) => row._id === status)?.count || 0;
        return acc;
      },
      {}
    );

    taskDistribution["All"] = totalTasks;

    const taskPriorities = ["Low", "Medium", "High"];

    const taskPriorityDistribution = await taskModel.aggregate([
      { $match: { assignedTo: userId } },
      {
        $group: {
          _id: "$priority",
          count: { $sum: 1 },
        },
      },
    ]);

    const taskPriorityLevels = taskPriorities.reduce(
      (acc: Record<string, number>, priority) => {
        const formattedKey = priority.replace(/\s+/g, "");
        acc[formattedKey] =
          taskPriorityDistribution.find((row) => row._id === priority)?.count ||
          0;
        return acc;
      },
      {}
    );

    const recentTasks = await taskModel
      .find({ assignedTo: userId })
      .sort({ createdAt: -1 })
      .limit(10)
      .select("title status priority dueDate createdAt");

    res.status(200).json({
      statistics: {
        totalTasks,
        pendingTasks,
        overdueTasks,
        completedTasks,
      },
      chart: {
        taskDistribution,
        taskPriorityLevels,
      },
      recentTasks,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
const getTasks = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { status } = req.query;
    let filter = {};

    // @ts-expect-error
    if (status) filter.status = status;

    let tasks;

    if (req?.user?.role === "admin") {
      tasks = await taskModel
        .find(filter)
        .populate("assignedTo", "name, email profileImageUrl");
    } else {
      tasks = await taskModel
        .find({ ...filter, assignedTo: req?.user?.id })
        .populate("assignedTo", "name, email profileImageUrl");
    }

    // add completed checklist count to each task
    tasks = await Promise.all(
      tasks?.map(async (task) => {
        const completedChecklistCount = task.todoChecklist.filter(
          (item) => item.completed
        ).length;
        return {
          ...task.toObject(), // Include all existing task data
          completedChecklistCount,
        };
      })
    );
    // summary status count
    const allTasks = await taskModel.countDocuments(
      req?.user?.role === "admin" ? {} : { assignedTo: req?.user?.id }
    );

    const pendingTasks = await taskModel.countDocuments({
      ...filter,
      status: "Pending",
      ...(req?.user?.role === "admin" ? {} : { assignedTo: req?.user?.id }),
    });
    const inProgressTasks = await taskModel.countDocuments({
      ...filter,
      status: "In progress",
      ...(req?.user?.role === "admin" ? {} : { assignedTo: req?.user?.id }),
    });
    const completedTasks = await taskModel.countDocuments({
      ...filter,
      status: "Completed",
      ...(req?.user?.role === "admin" ? {} : { assignedTo: req?.user?.id }),
    });

    res.status(200).json({
      tasks,
      statusSummary: {
        all: allTasks,
        pending: pendingTasks,
        inProgress: inProgressTasks,
        completed: completedTasks,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
const getTaskById = async (req: Request, res: Response) => {
  try {
    const task = await taskModel
      .findById(req.params.id)
      .populate("assignedTo", "name email profileImageUrl");

    if (!task) res.status(404).json({ message: "Task not found" });

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
const createTask = async (req: Request, res: Response) => {
  try {
    const {
      title,
      description,
      priority,
      dueDate,
      assignedTo,
      attachments,
      todoChecklist,
    } = req.body;

    if (!Array.isArray(assignedTo)) {
      res
        .status(400)
        .json({ message: "assignedTo must be an array of user IDs" });
    }

    const task = await taskModel.create({
      title,
      description,
      priority,
      dueDate,
      assignedTo,
      attachments,
      todoChecklist,
    });

    res.status(201).json({ message: "Task created successfully", task });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
const updateTask = async (req: Request, res: Response) => {
  try {
    const task = await taskModel.findByIdAndUpdate(req.params.id);

    if (!task) {
      res.status(404).json({ message: "Task not found" });
    } else {
      task.title = req.body.title || task?.title;
      task.description = req.body.description || task?.description;
      task.priority = req.body.priority || task?.priority;
      task.dueDate = req.body.dueDate || task?.dueDate;
      task.todoChecklist = req.body.todoChecklist || task?.todoChecklist;
      task.attachments = req.body.attachments || task?.attachments;

      if (req.body.assignedTo) {
        if (!Array.isArray(req.body?.assignedTo)) {
          res
            .status(400)
            .json({ message: "assignedTo array must be an array of user IDs" });
        }
        task.assignedTo = req.body.assignedTo;
      }
      const updatedTask = await task?.save();
      res
        .status(200)
        .json({ message: "Task updated successfully", updatedTask });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
const deleteTask = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const task = await taskModel.findById(req?.params?.id);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
    } else {
      await task.deleteOne();
      res.status(200).json({ message: "Task deleted successfully" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
const updateTaskStatus = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const task = await taskModel.findById(req.params.id);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
    } else {
      const isAssigned = task.assignedTo.some(
        (userId) => userId?.toString() === req.user?.id.toString()
      );

      if (!isAssigned && req?.user?.role !== "admin") {
        res
          .status(403)
          .json({ message: "You are not authorized to update this task" });
      }
      task.status = req.body.status;

      if (task.status === "Completed") {
        task.todoChecklist.forEach((item) => (item.completed = true));
        task.progress = 100;
      }

      await task.save();
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
const updateTaskChecklist = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { todoChecklist } = req.body;
    const task = await taskModel.findById(req.params.id);

    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    if (
      !task?.assignedTo?.includes(new Types.ObjectId(req.user?.id)) &&
      req.user?.role !== "admin"
    ) {
      res
        .status(403)
        .json({ message: "You are not authorized to update this task" });
      return;
    }

    if (!task || !todoChecklist) {
      res.status(400).json({ message: "Task or todoChecklist not provided" });
      return;
    }

    task.todoChecklist = todoChecklist;
    const completedCount = task.todoChecklist.filter(
      (item) => item.completed
    ).length;
    const totalItems = task.todoChecklist.length;
    task.progress =
      totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;

    if (task.progress === 100) task.status = "Completed";
    else if (task.progress > 0) task.status = "In Progress";
    else task.status = "Pending";

    await task.save();

    const updatedTask = await taskModel
      .findById(req.params.id)
      .populate("assignedTo", "name email profileImageUrl");
    res
      .status(200)
      .json({ message: "Task updated successfully", updatedTask });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export {
    createTask, deleteTask, getDashboardData, getTaskById, getTasks, getUserDashboardData, updateTask, updateTaskChecklist, updateTaskStatus
};
