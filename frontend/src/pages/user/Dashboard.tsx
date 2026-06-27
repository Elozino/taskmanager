import { useNavigate } from "react-router-dom";
import { useAuthContext } from "@/context/AuthContext";
import { useMemo } from "react";
import moment from "moment";
import { addThousandsSeparator } from "@/utils/helper";
import InfoCard from "@/components/cards/InfoCard";
import CustomBarChart from "@/components/charts/bar/CustomBarChart";
import CustomPieChart from "@/components/charts/pie/CustomPieChart";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { useGetUserDashboardTasks } from "@/service/hooks/task.service";
import TaskListTable from "@/components/tables/TaskListTable";
import { LuArrowRight } from "react-icons/lu";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const { data, isLoading, isError, error } = useGetUserDashboardTasks();

  const chartData = useMemo(() => {
    const taskDistribution = data?.chart?.taskDistribution || null;
    const taskPriorityLevels = data?.chart?.taskPriorityLevels || null;

    const taskDistributionData = [
      { name: "In Progress", value: taskDistribution?.InProgress || 2 },
      { name: "Pending", value: taskDistribution?.Pending || 10 },
      { name: "Completed", value: taskDistribution?.Completed || 5 },
    ];

    const priorityLevelsData = [
      { name: "Low", value: taskPriorityLevels?.Low || 10 },
      { name: "Medium", value: taskPriorityLevels?.Medium || 30 },
      { name: "High", value: taskPriorityLevels?.High || 50 },
    ];

    return {
      taskDistributionData,
      priorityLevelsData,
    };
  }, [data?.chart]);

  const onSeeMore = () => {
    navigate("/user/my-tasks");
  };

  if (isLoading) {
    return (
      <DashboardLayout activeMenu="Dashboard">
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </DashboardLayout>
    );
  }

  if (isError) {
    return (
      <DashboardLayout activeMenu="Dashboard">
        <div className="flex items-center justify-center py-20">
          <p className="text-red-500 text-sm">
            {(error as any)?.message || "Failed to load dashboard data"}
          </p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="card my-5">
        <div>
          <div className="col-span-3">
            <h2 className="text-xl md:text-2xl">Good Morning! {user?.name}</h2>
            <div className="text-xs md:text-sm text-gray-400 mt-1 5">
              {moment().format("dddd, MMMM Do YYYY")}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mt-5">
          {/* Info Cards */}
          <InfoCard
            //  icon={<IoMdCard />}
            label={"Total Tasks"}
            value={addThousandsSeparator(
              data?.chart?.taskDistribution?.All || 0,
            )}
            color={"bg-primary"}
          />
          <InfoCard
            //  icon={<IoMdCard />}
            label={"Pending Tasks"}
            value={addThousandsSeparator(
              data?.chart?.taskDistribution?.Pending || 0,
            )}
            color={"bg-violet-500"}
          />
          <InfoCard
            //  icon={<IoMdCard />}
            label={"In Progress Tasks"}
            value={addThousandsSeparator(
              data?.chart?.taskDistribution?.InProgress || 0,
            )}
            color={"bg-cyan-500"}
          />
          <InfoCard
            //  icon={<IoMdCard />}
            label={"Completed Tasks"}
            value={addThousandsSeparator(
              data?.chart?.taskDistribution?.Completed || 0,
            )}
            color={"bg-lime-500"}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 md:my-6">
        <div className="card">
          <div className="flex item-center justify-between">
            <h5 className="font-medium">Task Distribution</h5>
          </div>
          {/* custom pie chart */}
          <CustomPieChart
            data={chartData.taskDistributionData}
            color={["#6366F1", "#8B5CF6", "#22D3EE"]}
          />
        </div>
        <div className="card">
          <div className="flex item-center justify-between">
            <h5 className="font-medium">Task Priority</h5>
          </div>
          {/* custom pie chart */}
          <CustomBarChart
            data={chartData?.priorityLevelsData}
            color={["#6366F1", "#8B5CF6", "#22D3EE"]}
          />
        </div>
        <div className="md:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between">
              <h5 className="text-lg">Recent Tasks</h5>

              <button onClick={onSeeMore} className="card-btn">
                See All
                <LuArrowRight className="text-base" />
              </button>
            </div>

            <TaskListTable tableData={data?.recentTasks || []} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
