import { axiosClient } from "@/config/axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ENDPOINTS, TANSTACK_KEYS } from "../endpoints";
import { TASK_PRIORITY, TASK_STATUS } from "@/types/enum";
import toast from "react-hot-toast";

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

export const useGetTasks = () =>
  useQuery<GetTaskResponseDTO>({
    queryKey: [TANSTACK_KEYS.TASK.ALL],
    queryFn: async () =>
      await axiosClient<GetTaskResponseDTO>({
        method: "GET",
        url: ENDPOINTS.TASKS.GET_ALL_TASKS,
      }),
  });

export const useCreateTask = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) =>
      await axiosClient({
        method: "POST",
        url: ENDPOINTS.TASKS.CREATE_TASK,
        data,
      }),
    onSuccess: () => {
      toast.success('Task created successfully')
      queryClient.invalidateQueries({ queryKey: [TANSTACK_KEYS.TASK.ALL] })
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create task')
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ taskId, data }: { taskId: string; data: Record<string, unknown> }) =>
      await axiosClient({
        method: "PUT",
        url: ENDPOINTS.TASKS.UPDATE_TASK(taskId),
        data,
      }),
    onSuccess: () => {
      toast.success('Task updated successfully')
      queryClient.invalidateQueries({ queryKey: [TANSTACK_KEYS.TASK.ALL] })
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update task')
    },
  });
};

export const useDeleteTask = () => {
  return useMutation({
    mutationFn: async (taskId: string) =>
      await axiosClient({
        method: "DELETE",
        url: ENDPOINTS.TASKS.DELETE_TASK(taskId),
      }),
  });
};

export const useGetTaskById = (taskId: string) => {
  return useQuery({
    queryKey: [TANSTACK_KEYS.TASK.DETAIL, taskId],
    queryFn: async () =>
      await axiosClient({
        method: "GET",
        url: ENDPOINTS.TASKS.GET_TASK_BY_ID(taskId),
      }),
  });
};
