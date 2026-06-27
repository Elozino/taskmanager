import type { FC } from "react";
import type { Task } from "../../service/hooks/task.service";
import Progress from "../layouts/Progress";
import moment from "moment";
import AvatarGroup from "../avatar/AvatarGroup";
import { LuPaperclip } from "react-icons/lu";

interface TaskCardProps {
  task: Task;
  onTaskClick: (task: Task) => void;
}
const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending":
      return "text-cyan-500 bg-cyan-50 border border-cyan-500/10";
    case "In Progress":
      return "text-blue-500 bg-blue-50 border border-blue-500/10";
    case "Completed":
      return "text-lime-500 bg-lime-50 border border-lime-500/20";
    default:
      return "text-violet-500 bg-violet-50 border border-violet-500/10";
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "Low":
      return "text-emerald-500 bg-emerald-50 border border-emerald-500/10";
    case "Medium":
      return "text-amber-500 bg-amber-50 border border-amber-500/10";
    case "High":
      return "text-rose-500 bg-rose-50 border border-rose-500/10";
    default:
      return "text-gray-500 bg-gray-50 border border-gray-500/10";
  }
};

const TaskCard: FC<TaskCardProps> = ({ task, onTaskClick }) => {
  const {
    status,
    priority,
    title,
    description,
    completedChecklistCount,
    todoChecklist,
    createdAt,
    dueDate,
    assignedTo,
    attachments,
  } = task;
  return (
    <div
      className="bg-white rounded-xl py-4  shadow-md shadow-gray-100 border border-gray-200/50 cursor-pointer"
      onClick={() => onTaskClick(task)}
    >
      <div className="flex items-end gap-3 px-4">
        <div
          className={`text-sm font-medium ${getStatusColor(status)} px-4 py-0.5 rounded`}
        >
          {status}
        </div>
        <div
          className={`text-sm font-medium ${getPriorityColor(priority)} px-4 py-0.5 rounded`}
        >
          {priority} Priority
        </div>
      </div>
      <div
        className={`px-4 border-l-[3px] border-gray-500/10 ${status === "In Progress" ? "border-cyan-500" : status === "Completed" ? "border-indigo-500" : "border-violet-500"}`}
      >
        <p className="text-sm font-medium text-gray-800 mt-8 line-clamp-2">
          {title}
        </p>
        <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-[18px]">
          {description}
        </p>
        <p className="text-[13px] text-gray-700/80 font-medium my-2 leading-[18px]">
          Task Done: {""}{" "}
          <span className="font-semibold text-gray-700">
            {" "}
            {completedChecklistCount} / {todoChecklist?.length}
          </span>
        </p>
        <Progress
          progress={
            (completedChecklistCount / (todoChecklist?.length ?? 1)) * 100
          }
          status={status}
        />
      </div>

      <div className="px-4">
        <div className="flex items-center justify-between my-1">
          <div>
            <label className="text-xs text-gray-500">Start Date</label>
            <p className="text-[13px] font-medium text-gray-900">
              {moment(createdAt).format("Do MM YYYY")}
            </p>
          </div>
          <div>
            <label className="text-xs text-gray-500">Due Date</label>
            <p className="text-[13px] font-medium text-gray-900">
              {moment(dueDate).format("Do MM YYYY")}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between mt-3">
          <AvatarGroup
            avatars={assignedTo.map((user) => user.profileImageUrl)}
            maxVisible={3}
          />
          {attachments && attachments?.length > 0 && (
            <div className="flex items-center gap-2 bg-blue-50 px-2 py-1.5 rounded-lg">
              <LuPaperclip className="text-primary" />{" "}
              <span className="text-sm text-gray-900">
                {attachments.length}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
