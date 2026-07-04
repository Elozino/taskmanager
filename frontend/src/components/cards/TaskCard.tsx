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
      return "text-goldflare bg-goldflare/10 border border-goldflare/20";
    case "In Progress":
      return "text-tealcore bg-tealcore/10 border border-tealcore/20";
    case "Completed":
      return "text-success bg-success/10 border border-success/20";
    default:
      return "text-primary bg-primary/10 border border-primary/20";
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "Low":
      return "text-tealcore bg-tealcore/10 border border-tealcore/20";
    case "Medium":
      return "text-goldflare bg-goldflare/10 border border-goldflare/20";
    case "High":
      return "text-primary bg-primary/10 border border-primary/20";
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
      className="group bg-white rounded-lg py-4 shadow-[0_16px_50px_rgba(23,32,28,0.08)] border border-black/5 cursor-pointer transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(23,32,28,0.13)] dark:bg-[#151824] dark:border-white/10 dark:shadow-[0_18px_70px_rgba(0,0,0,0.28)]"
      onClick={() => onTaskClick(task)}
    >
      <div className="flex items-end gap-3 px-4">
        <div
          className={`text-xs font-extrabold ${getStatusColor(status)} px-3 py-1 rounded-full`}
        >
          {status}
        </div>
        <div
          className={`text-xs font-extrabold ${getPriorityColor(priority)} px-3 py-1 rounded-full`}
        >
          {priority} Priority
        </div>
      </div>
      <div
        className={`px-4 mt-5 border-l-[3px] border-black/10 ${status === "In Progress" ? "border-tealcore" : status === "Completed" ? "border-success" : "border-primary"}`}
      >
        <p className="text-base font-extrabold text-ink line-clamp-2 group-hover:text-primary transition dark:text-white">
          {title}
        </p>
        <p className="text-xs text-ink/55 mt-1.5 line-clamp-2 leading-[18px] dark:text-white/55">
          {description}
        </p>
        <p className="text-[13px] text-ink/70 font-bold my-3 leading-[18px] dark:text-white/70">
          Task Done: {""}{" "}
          <span className="font-extrabold text-ink dark:text-white">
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
            <label className="text-xs font-semibold text-ink/45 dark:text-white/45">Start Date</label>
            <p className="text-[13px] font-extrabold text-ink dark:text-white">
              {moment(createdAt).format("Do MM YYYY")}
            </p>
          </div>
          <div>
            <label className="text-xs font-semibold text-ink/45 dark:text-white/45">Due Date</label>
            <p className="text-[13px] font-extrabold text-ink dark:text-white">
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
            <div className="flex items-center gap-2 bg-primary/10 px-2 py-1.5 rounded-lg">
              <LuPaperclip className="text-primary" />{" "}
              <span className="text-sm font-bold text-ink dark:text-white">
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
