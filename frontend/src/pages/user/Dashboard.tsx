import { useNavigate } from "react-router-dom";
import { useAuthContext } from "@/context/AuthContext";
import { useMemo } from "react";
import moment from "moment";
import { addThousandsSeparator } from "@/utils/helper";
import InfoCard from "@/components/cards/InfoCard";
import CustomBarChart from "@/components/charts/bar/CustomBarChart";
import CustomPieChart from "@/components/charts/pie/CustomPieChart";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { ErrorState, LoadingState } from "@/components/states/AsyncState";
import { useGetUserDashboardTasks } from "@/service/hooks/task.service";
import TaskListTable from "@/components/tables/TaskListTable";
import { LuArrowRight } from "react-icons/lu";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const { data, isLoading, isError, error, refetch } = useGetUserDashboardTasks();

  const chartData = useMemo(() => {
    const taskDistribution = data?.chart?.taskDistribution;
    const taskPriorityLevels = data?.chart?.taskPriorityLevels;

    const taskDistributionData = [
      { name: "In Progress", value: taskDistribution?.InProgress ?? 0 },
      { name: "Pending", value: taskDistribution?.Pending ?? 0 },
      { name: "Completed", value: taskDistribution?.Completed ?? 0 },
    ];

    const priorityLevelsData = [
      { name: "Low", value: taskPriorityLevels?.Low ?? 0 },
      { name: "Medium", value: taskPriorityLevels?.Medium ?? 0 },
      { name: "High", value: taskPriorityLevels?.High ?? 0 },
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
        <LoadingState
          className="my-5"
          title="Loading your orbit"
          description="Fetching your assigned work and task health."
        />
      </DashboardLayout>
    );
  }

  if (isError) {
    return (
      <DashboardLayout activeMenu="Dashboard">
        <ErrorState
          className="my-5"
          title="Dashboard could not load"
          description={(error as any)?.message || "Failed to load dashboard data"}
          onAction={() => refetch()}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="card my-5 overflow-hidden relative">
        <div className="absolute right-0 top-0 h-28 w-64 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.18),transparent_60%)]" />
        <div className="relative">
          <div className="col-span-3">
            <p className="text-xs font-extrabold uppercase text-tealcore">Personal orbit</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-ink dark:text-white">Good Morning, {user?.name}</h2>
            <div className="text-xs md:text-sm text-ink/45 mt-1 dark:text-white/45">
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
            color={"bg-goldflare"}
          />
          <InfoCard
            //  icon={<IoMdCard />}
            label={"In Progress Tasks"}
            value={addThousandsSeparator(
              data?.chart?.taskDistribution?.InProgress || 0,
            )}
            color={"bg-tealcore"}
          />
          <InfoCard
            //  icon={<IoMdCard />}
            label={"Completed Tasks"}
            value={addThousandsSeparator(
              data?.chart?.taskDistribution?.Completed || 0,
            )}
            color={"bg-success"}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 md:my-6">
        <div className="card">
          <div className="flex item-center justify-between">
            <h5 className="font-extrabold text-ink dark:text-white">Task Distribution</h5>
          </div>
          {/* custom pie chart */}
          <CustomPieChart
            data={chartData.taskDistributionData}
            color={["#14B8A6", "#F5A524", "#22C55E"]}
          />
        </div>
        <div className="card">
          <div className="flex item-center justify-between">
            <h5 className="font-extrabold text-ink dark:text-white">Task Priority</h5>
          </div>
          {/* custom pie chart */}
          <CustomBarChart
            data={chartData?.priorityLevelsData}
            color={["#14B8A6", "#F5A524", "#6C5CE7"]}
          />
        </div>
        <div className="md:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between">
              <h5 className="text-lg font-extrabold text-ink dark:text-white">Recent Tasks</h5>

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
