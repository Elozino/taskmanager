import DashboardLayout from "@/components/layouts/DashboardLayout";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGetTasks } from "../../service/hooks/task.service";
import TaskStatusTabs from "@/components/tabs/TaskStatusTabs";
import TaskCard from "@/components/cards/TaskCard";
import type { Task } from "../../service/hooks/task.service";

const MyTasks = () => {
  const navigate = useNavigate();
  const [filterState, setFilterState] = useState("All");

  const { data: allTasks } = useGetTasks({
    status: filterState === "All" ? "" : filterState,
  });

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
    navigate(`/user/task-details/${task?._id}`);
  };

  return (
    <DashboardLayout activeMenu="Manage Tasks">
      <div className="my-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl md:text-2xl font-medium">My Tasks</h2>
          </div>

          {tabsData?.[0]?.count > 0 && (
            <TaskStatusTabs
              tabs={tabsData}
              activeTab={filterState}
              setActiveTab={setFilterState}
            />
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {allTasks?.tasks?.map((task) => (
            <TaskCard
              key={task?._id}
              task={task}
              onTaskClick={() => handleClick(task)}
            />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyTasks;
