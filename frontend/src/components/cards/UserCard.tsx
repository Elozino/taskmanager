import type { FC } from "react";
import type { GetAllUsersResponseDTO } from "../../service/hooks/user.service";

interface ComponentNameProps {
  userInfo: GetAllUsersResponseDTO;
}

const ComponentName: FC<ComponentNameProps> = ({ userInfo }) => {
  return (
    <div className="user-card p-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={userInfo.profileImageUrl ?? "https://via.placeholder.com/150"}
            alt={userInfo.name + "avatar"}
            aria-label={userInfo.name + "avatar"}
            className="size-12 rounded-full border-2 border-white object-cover"
          />

          <div>
            <p className="">{userInfo.name}</p>
            <p className="">{userInfo.email}</p>
          </div>
        </div>
      </div>

      <div className="flex items-end gap-3 mt-5">
        <StatCard
          label="Pending"
          count={userInfo.pendingTasks}
          status="Pending"
        />
        <StatCard
          label="In Progress"
          count={userInfo.inProgressTasks}
          status="In Progress"
        />
        <StatCard
          label="Completed"
          count={userInfo.completedTasks}
          status="Completed"
        />
      </div>
    </div>
  );
};

export default ComponentName;

const getStatusTagColor = (status: string) => {
  switch (status) {
    case "In Progress":
      return "text-cyan-500 bg-gray-50";
    case "Completed":
      return "text-indigo-500 bg-gray-50";
    default:
      return "text-violet-500 bg-gray-50";
  }
};

const StatCard: FC<{ label: string; count: number; status: string }> = ({
  label,
  count,
  status,
}) => {
  return (
    <div
      className={`flex-1 text-[10px] font-medium ${getStatusTagColor(status)} px-4 py-0.5 rounded`}
    >
      <span className="text-[12px] font-semibold">{count}</span> <br /> {label}
    </div>
  );
};
