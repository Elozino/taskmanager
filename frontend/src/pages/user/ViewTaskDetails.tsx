import AvatarGroup from "@/components/avatar/AvatarGroup";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { EmptyState, ErrorState, LoadingState } from "@/components/states/AsyncState";
import {
  useGetTaskById,
  useUpdateTaskChecklist,
} from "@/service/hooks/task.service";
import moment from "moment";
import type { FC } from "react";
import { LuSquareArrowUpRight } from "react-icons/lu";
import { useParams } from "react-router-dom";

const getStatusTagColor = (status: string) => {
  switch (status) {
    case "In Progress":
      return "text-cyan-500 bg-cyan-50 border border-cyan-500/10";
    case "Completed":
      return "text-lime-500 bg-lime-50 border border-lime-500/10";
    case "Pending":
      return "text-yellow-500 bg-yellow-50 border border-yellow-500/10";
    default:
      return "text-violet-500 bg-violet-50 border border-violet-500/10";
  }
};

const ViewTaskDetails: FC = () => {
  const { id } = useParams();

  const { data: task, isLoading, isError, error, refetch } = useGetTaskById(id!);

  const { mutate: updateTodoChecklist } = useUpdateTaskChecklist();

  const handleTodoChecklistChange = (item: {
    _id: string;
    text: string;
    completed: boolean;
  }) => {
    if (!task?.todoChecklist) return;
    updateTodoChecklist({
      taskId: id!,
      todoChecklist: task.todoChecklist.map((i) =>
        i._id === item._id ? { ...i, completed: !item.completed } : i,
      ),
    });
  };

  const handleLinkClick = (url: string | undefined) => {
    if (url) {
      if (!/^https?:\/\//.test(url)) {
        url = `https://${url}`;
      }
      window.open(url, "_blank");
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout activeMenu="Task Details">
        <LoadingState
          className="mt-5"
          title="Loading task details"
          description="Fetching checklist, attachments, and ownership."
        />
      </DashboardLayout>
    );
  }

  if (isError) {
    return (
      <DashboardLayout activeMenu="Task Details">
        <ErrorState
          className="mt-5"
          title="Task details could not load"
          description={(error as any)?.message || "Failed to load task details"}
          onAction={() => refetch()}
        />
      </DashboardLayout>
    );
  }

  if (!task) {
    return (
      <DashboardLayout activeMenu="Task Details">
        <EmptyState
          className="mt-5"
          title="Task not found"
          description="This task may have been deleted or moved."
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeMenu="Task Details">
      <div className="mt-5">
        <div className="grid grid-cols-1md:grid-cols-4mt-4">
          <div className="form-card cols-span-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm md:text-xl font-medium">{task.title}</h2>
              <div
                className={`${getStatusTagColor(task.status)} text-[13px] font-medium px-4 py-0.5 rounded`}
              >
                {task.status}
              </div>
            </div>

            <div className="mt-4">
              <InfoBox label="Description" description={task.description} />
            </div>

            <div className="grid grid-cols-12 gap-4 mt-4">
              <div className="col-span-6 md:col-span-4">
                <InfoBox label="Priority" description={task.priority} />
              </div>
              <div className="col-span-6 md:col-span-4">
                <InfoBox
                  label="Due Date"
                  description={
                    task.dueDate
                      ? moment(task.dueDate).format("Do MM YYYY")
                      : "N/A"
                  }
                />
              </div>

              <div className="col-span-6 md:col-span-4">
                <label className="text-xs font-medium text-slate-500">
                  Assigned To
                </label>

                <AvatarGroup
                  avatars={
                    task.assignedTo?.map((user) => user.profileImageUrl) ?? []
                  }
                  maxVisible={3}
                />
              </div>
            </div>
            <div className="mt-2">
              <label className="text-xs font-medium text-slate-500">
                Todo Checklist
              </label>
              {task.todoChecklist?.length ? (
                task.todoChecklist.map((item) => (
                  <TodoCheckList
                    key={item._id}
                    text={item.text}
                    isChecked={item.completed}
                    onChange={() => handleTodoChecklistChange(item)}
                  />
                ))
              ) : (
                <p className="text-xs text-gray-400 mt-1">No checklist items</p>
              )}
            </div>

            {task.attachments && task.attachments.length > 0 && (
              <div className="mt-2">
                <label className="text-xs font-medium text-slate-500">
                  Attachments
                </label>
                {task.attachments.map((item, index) => (
                  <Attachment
                    key={item + index}
                    index={index}
                    link={item}
                    onClick={() => handleLinkClick(item)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ViewTaskDetails;

interface InfoBoxProps {
  label: string;
  description: string;
}

const InfoBox: FC<InfoBoxProps> = ({ label, description }) => {
  return (
    <>
      <label className="text-xs font-medium text-slate-500">{label}</label>
      <p className="text-xs md:text[13px] font-medium text-gray-700  mt-0.5">
        {description}
      </p>
    </>
  );
};

const TodoCheckList: FC<{
  text: string;
  isChecked: boolean;
  onChange: () => void;
}> = ({ text, isChecked, onChange }) => {
  return (
    <div className="flex items-center gap-3 p-3">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={onChange}
        className="size-4 text-primary bg-gray-100 border-gray-300 rounded-sm outline-none cursor-pointer"
      />
      <p className="text-[13px] text-gray-800">{text}</p>
    </div>
  );
};

const Attachment: FC<{
  link: string | undefined;
  index: number;
  onClick: () => void;
}> = ({ link, index, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="flex justify-between bg-gray-50 border border-gray-100 px-3 py-2 rounded-md mt-2 mb-3 cursor-pointer"
    >
      <div className="flex-1 flex items-center gap-3">
        <span className="text-xs text-gray-400  font-semibold mr-2">
          {index < 9 ? `0${index + 1}` : `${index + 1}`}
        </span>
        <p className="text-[13px] text-gray-800">{link}</p>
      </div>

      <LuSquareArrowUpRight className="text-gray-400" />
    </div>
  );
};
