import DashboardLayout from "@/components/layouts/DashboardLayout";
import { useGetAllUsers } from "@/service/hooks/user.service";
import { useDownloadUsersReport } from "@/service/hooks/report.service";
import { LuFileSpreadsheet } from "react-icons/lu";
import UserCard from "@/components/cards/UserCard";

const ManageUsers = () => {
  const { data: users, isLoading } = useGetAllUsers();
  const { mutate: handleDownloadReport } = useDownloadUsersReport();

  return (
    <DashboardLayout activeMenu="Team Members">
      <div className="mt-5 mb-10">
        <div className="flex md:flex-row md:items-center justify-between">
          <h2 className="text-lg md:text-xl font-medium">Team members</h2>

          <button
            className="flex md:flex download-btn"
            onClick={handleDownloadReport}
          >
            <LuFileSpreadsheet className="text-lg" />
            Download Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {users &&
            users.map((user) => <UserCard key={user._id} userInfo={user} />)}
        </div>
      </div>
    </DashboardLayout>
  );
};
export default ManageUsers;
