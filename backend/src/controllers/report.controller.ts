import { Request, Response } from "express";
import { Types } from "mongoose";
import taskModel from "../models/task.model";
import excelJS from "exceljs";
import userModel from "../models/user.model";

interface AssignedUser {
  _id: Types.ObjectId;
  name?: string;
  email?: string;
}

const exportTaskReport = async (req: Request, res: Response) => {
  try {
    const tasks = await taskModel
      .find()
      .populate<{ assignedTo: AssignedUser[] }>("assignedTo", "name email");

    const workbook = new excelJS.Workbook();
    const worksheet = workbook.addWorksheet("Tasks Report");

    worksheet.columns = [
      { header: "Task ID", key: "_id", width: 25 },
      { header: "Title", key: "title", width: 30 },
      { header: "Description", key: "description", width: 50 },
      { header: "Priority", key: "priority", width: 15 },
      { header: "Status", key: "status", width: 20 },
      { header: "Due Date", key: "dueDate", width: 20 },
      { header: "Assigned To", key: "assignedTo", width: 30 },
    ];

    tasks.forEach((task) => {
      const assignedTo = Array.isArray(task.assignedTo)
        ? task.assignedTo
            .map(
              (user) => `${user?.name || "Unknown"} ${user?.email || ""}`,
            )
            .join(", ")
        : "Unassigned";
      worksheet.addRow({
        _id: task._id,
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate,
        assignedTo: assignedTo || "Unassigned",
      });
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=tasks_report.xlsx",
    );

    await workbook.xlsx.write(res).then(() => res.end());
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
interface UserReportEntry {
  name?: string;
  email?: string;
  taskCount: number;
  pendingTasks: number;
  completedTasks: number;
  inProgressTasks: number;
}

const exportUserReport = async (req: Request, res: Response) => {
  try {
    const users = await userModel.find().select("name email _id").lean();

    const userTasks = await taskModel
      .find()
      .populate<{ assignedTo: AssignedUser[] }>("assignedTo", "name email _id");

    const userTaskMap: Record<string, UserReportEntry> = {};

    users.forEach((user) => {
      userTaskMap[user._id.toString()] = {
        name: user?.name,
        email: user?.email,
        taskCount: 0,
        pendingTasks: 0,
        completedTasks: 0,
        inProgressTasks: 0,
      };
    });

    userTasks.forEach((task) => {
      if (task.assignedTo) {
        task.assignedTo?.forEach((user) => {
          const userId = user._id.toString();
          if (userTaskMap[userId]) {
            userTaskMap[userId].taskCount++;
            if (task.status === "Pending")
              userTaskMap[userId].pendingTasks++;
            if (task.status === "Completed")
              userTaskMap[userId].completedTasks++;
            if (task.status === "In Progress")
              userTaskMap[userId].inProgressTasks++;
          }
        });
      }
    });
    const workbook = new excelJS.Workbook();
    const worksheet = workbook.addWorksheet("Users Report");

    worksheet.columns = [
      { header: "User ID", key: "_id", width: 25 },
      { header: "Name", key: "name", width: 30 },
      { header: "Email", key: "email", width: 50 },
      { header: "Task Assigned Tasks", key: "taskCount", width: 15 },
      { header: "Pending Tasks", key: "pendingTasks", width: 20 },
      { header: "Completed Tasks", key: "completedTasks", width: 20 },
      { header: "In Progress Tasks", key: "inProgressTasks", width: 20 },
    ];

    Object.values(userTaskMap).forEach((user) => {
      worksheet.addRow(user);
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=users_report.xlsx",
    );

    await workbook.xlsx.write(res).then(() => res.end());
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export { exportTaskReport, exportUserReport };
