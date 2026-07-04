import type { FC } from "react";
import type { GetAllUsersResponseDTO } from "../../service/hooks/user.service";
import { LuShieldCheck } from "react-icons/lu";

interface ComponentNameProps {
  userInfo: GetAllUsersResponseDTO;
  isCurrentUser?: boolean;
  isUpdatingRole?: boolean;
  onGrantAdmin?: () => void;
}

const ComponentName: FC<ComponentNameProps> = ({
  userInfo,
  isCurrentUser = false,
  isUpdatingRole = false,
  onGrantAdmin,
}) => {
  const isAdmin = userInfo.role === "admin";

  return (
    <div className="user-card p-4 transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(23,32,28,0.13)]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={userInfo.profileImageUrl ?? "https://via.placeholder.com/150"}
            alt={userInfo.name + "avatar"}
            aria-label={userInfo.name + "avatar"}
            className="size-14 rounded-full border-2 border-white object-cover shadow-lg shadow-black/10"
          />

          <div>
            <p className="font-extrabold text-ink dark:text-white">{userInfo.name}</p>
            <p className="text-xs font-medium text-ink/50 break-all dark:text-white/50">{userInfo.email}</p>
          </div>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
            isAdmin
              ? "bg-primary/10 text-primary"
              : "bg-tealcore/10 text-tealcore"
          }`}
        >
          {isAdmin ? "Admin" : "Member"}
        </span>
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

      {!isAdmin && !isCurrentUser && (
        <button
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-extrabold text-primary transition hover:border-primary/50 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-primary/15"
          disabled={isUpdatingRole}
          onClick={onGrantAdmin}
        >
          <LuShieldCheck />
          {isUpdatingRole ? "Granting..." : "Grant Admin Access"}
        </button>
      )}
    </div>
  );
};

export default ComponentName;

const getStatusTagColor = (status: string) => {
  switch (status) {
    case "In Progress":
      return "text-tealcore bg-tealcore/10";
    case "Completed":
      return "text-success bg-success/10";
    default:
      return "text-primary bg-primary/10";
  }
};

const StatCard: FC<{ label: string; count: number; status: string }> = ({
  label,
  count,
  status,
}) => {
  return (
    <div
      className={`flex-1 text-[10px] font-bold ${getStatusTagColor(status)} px-3 py-2 rounded-lg`}
    >
      <span className="text-base font-extrabold">{count}</span> <br /> {label}
    </div>
  );
};
