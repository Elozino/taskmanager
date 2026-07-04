import DashboardLayout from "@/components/layouts/DashboardLayout";
import { useGetAllUsers, useUpdateUserRole } from "@/service/hooks/user.service";
import { useDownloadUsersReport } from "@/service/hooks/report.service";
import { LuFileSpreadsheet } from "react-icons/lu";
import UserCard from "@/components/cards/UserCard";
import { useAuthContext } from "@/context/AuthContext";

const ManageUsers = () => {
  const { user: currentUser } = useAuthContext();
  const { data: users, isLoading, isError, error } = useGetAllUsers();
  const { mutate: handleDownloadReport } = useDownloadUsersReport();
  const { mutate: updateUserRole, isPending: isUpdatingRole } =
    useUpdateUserRole();

  return (
    <DashboardLayout activeMenu="Team Members">
      <div className="mt-5 mb-10">
        <div className="flex md:flex-row md:items-center justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase text-tealcore">Crew readiness</p>
            <h2 className="mt-1 text-2xl md:text-3xl font-extrabold text-ink dark:text-white">Team members</h2>
          </div>

          <button
            className="flex md:flex download-btn"
            onClick={() => handleDownloadReport()}
          >
            <LuFileSpreadsheet className="text-lg" />
            Download Report
          </button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        ) : isError ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-red-500 text-sm">
              {(error as any)?.message || "Failed to load users"}
            </p>
          </div>
        ) : !users?.length ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-gray-500 text-sm">No users found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
            {users.map((user) => (
              <UserCard
                key={user._id}
                userInfo={user}
                isCurrentUser={currentUser?._id === user._id}
                isUpdatingRole={isUpdatingRole}
                onGrantAdmin={() =>
                  updateUserRole({ userId: user._id, role: "admin" })
                }
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
export default ManageUsers;
