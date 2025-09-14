import { axiosClient } from "@/config/axios";
import { useQuery } from "@tanstack/react-query";
import { ENDPOINTS, TANSTACK_KEYS } from "../endpoints";
import { TASK_PRIORITY, TASK_STATUS } from "@/types/enum";

export interface GetTaskResponseDTO {
  statistics: Statistics;
  chart: Chart;
  recentTasks: RecentTask[];
}

interface RecentTask {
  _id: string;
  title: string;
  priority: TASK_PRIORITY;
  status: TASK_STATUS;
  dueDate: string;
  createdAt: string;
}

interface Chart {
  taskDistribution: TaskDistribution;
  taskPriorityLevels: TaskPriorityLevels;
}

interface TaskPriorityLevels {
  Low: number;
  Medium: number;
  High: number;
}

interface TaskDistribution {
  InProgress: number;
  Pending: number;
  Completed: number;
  All: number;
}

interface Statistics {
  totalTasks: number;
  pendingTasks: number;
  overdueTasks: number;
  completedTasks: number;
}

export const useGetTasks = () => useQuery<GetTaskResponseDTO>({
  queryKey: [TANSTACK_KEYS.TASK.ALL],
  queryFn: async () => await axiosClient<GetTaskResponseDTO>({
    method: "GET",
    url: ENDPOINTS.TASKS.GET_ALL_TASKS
  })
});