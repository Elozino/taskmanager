import DashboardLayout from "@/components/layouts/DashboardLayout";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGetTasks } from "../../service/hooks/task.service";
import { LuFileSpreadsheet } from "react-icons/lu";
import TaskStatusTabs from "@/components/tabs/TaskStatusTabs";
import TaskCard from "@/components/cards/TaskCard";
import { EmptyState, ErrorState, LoadingState } from "@/components/states/AsyncState";
import type { Task } from "../../service/hooks/task.service";
import { useDownloadTasksReport } from "../../service/hooks/report.service";

const ManageTasks = () => {
  const navigate = useNavigate();
  const [filterState, setFilterState] = useState("All");

  const {
    data: allTasks,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetTasks({
    status: filterState === "All" ? "" : filterState,
  });
  const { mutate: handleDownloadReport } = useDownloadTasksReport();

  const tabsData = useMemo(() => {
    const statusArray = [
      { label: "All", count: allTasks?.statusSummary?.all || 0 },
      { label: "Pending", count: allTasks?.statusSummary?.pending || 0 },
      { label: "In Progress", count: allTasks?.statusSummary?.inProgress || 0 },
      { label: "Completed", count: allTasks?.statusSummary?.completed || 0 },
    ];

    return statusArray ?? [];
  }, [allTasks]);

  const handleClick = (task: Task) => {
    navigate("/admin/create-task", { state: { taskId: task?._id } });
  };

  return (
    <DashboardLayout activeMenu="Manage Tasks">
      <div className="my-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase text-primary">Operations board</p>
              <h2 className="mt-1 text-2xl md:text-3xl font-extrabold text-ink dark:text-white">My Tasks</h2>
            </div>

            <button
              onClick={() => handleDownloadReport()}
              className="flex lg:hidden download-btn"
            >
              <LuFileSpreadsheet className="text-lg" />
              Download Report
            </button>
          </div>

          {tabsData?.[0]?.count > 0 && (
            <div className="flex items-center justify-between gap-3">
              <TaskStatusTabs
                tabs={tabsData}
                activeTab={filterState}
                setActiveTab={setFilterState}
              />

              <button
                onClick={() => handleDownloadReport()}
                className="hidden lg:flex download-btn"
              >
                <LuFileSpreadsheet className="text-lg" />
                Download Report
              </button>
            </div>
          )}
        </div>

        {isLoading ? (
          <LoadingState
            className="mt-4"
            title="Loading tasks"
            description="Fetching the latest operations board."
          />
        ) : isError ? (
          <ErrorState
            className="mt-4"
            title="Tasks could not load"
            description={(error as any)?.message || "Failed to load tasks"}
            onAction={() => refetch()}
          />
        ) : !allTasks?.tasks?.length ? (
          <EmptyState
            className="mt-4"
            title="No tasks found"
            description="Try another status filter or create a new task."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
            {allTasks.tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onTaskClick={() => handleClick(task)}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ManageTasks;
