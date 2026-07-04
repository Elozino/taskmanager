import { axiosClient } from "@/config/axios";
import { TASK_PRIORITY, TASK_STATUS } from "@/types/enum";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { ENDPOINTS, TANSTACK_KEYS } from "../endpoints";

interface ApiErrorResponse {
  response?: {
    data?: {
      message?: string;
    };
  };
}

const hasApiResponseMessage = (error: unknown): error is ApiErrorResponse =>
  typeof error === "object" && error !== null && "response" in error;

const getTaskMutationErrorMessage = (error: unknown, fallback: string) => {
  const responseMessage = hasApiResponseMessage(error)
    ? error.response?.data?.message
    : undefined;
  if (typeof responseMessage === "string") return responseMessage;
  if (error instanceof Error && error.name === "ApiError") return error.message;
  return fallback;
};

export interface GetDashboardDataResponseDTO {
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

interface GetTaskResponseDTO {
  tasks: Task[];
  statusSummary: StatusSummary;
}

interface StatusSummary {
  all: number;
  pending: number;
  inProgress: number;
  completed: number;
}

export interface Task {
  attachments: null | string[];
  _id: string;
  title: string;
  description: string;
  todoChecklist: TodoChecklist[];
  priority: string;
  status: string;
  dueDate: string;
  assignedTo: AssignedTo[];
  attachment: null;
  progress: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
  completedChecklistCount: number;
}

interface AssignedTo {
  _id: string;
  email: string;
  profileImageUrl: string;
}

interface TodoChecklist {
  text: string;
  completed: boolean;
  _id: string;
}

export const useGetDashboardTasks = () =>
  useQuery<GetDashboardDataResponseDTO>({
    queryKey: [TANSTACK_KEYS.TASK.DASHBOARD_DATA],
    queryFn: async () =>
      await axiosClient<GetDashboardDataResponseDTO>({
        method: "GET",
        url: ENDPOINTS.TASKS.GET_DASHBOARD_DATA,
      }),
  });

export const useGetUserDashboardTasks = () =>
  useQuery<GetDashboardDataResponseDTO>({
    queryKey: [TANSTACK_KEYS.TASK.DASHBOARD_DATA],
    queryFn: async () =>
      await axiosClient<GetDashboardDataResponseDTO>({
        method: "GET",
        url: ENDPOINTS.TASKS.GET_USER_DASHBOARD_DATA,
      }),
  });

export const useGetTasks = (params: { status: string }) =>
  useQuery<GetTaskResponseDTO>({
    queryKey: [TANSTACK_KEYS.TASK.ALL, JSON.stringify(params)],
    queryFn: async () =>
      await axiosClient<GetTaskResponseDTO>({
        method: "GET",
        url: ENDPOINTS.TASKS.GET_ALL_TASKS,
        params,
      }),
  });

export const useCreateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) =>
      await axiosClient({
        method: "POST",
        url: ENDPOINTS.TASKS.CREATE_TASK,
        data,
      }),
    onSuccess: (_data, variables) => {
      toast.success("Task updated successfully");
      queryClient.invalidateQueries({ queryKey: [TANSTACK_KEYS.TASK.ALL] });
      queryClient.invalidateQueries({
        queryKey: [TANSTACK_KEYS.TASK.DETAIL, variables.taskId],
      });
    },
    onError: (error: unknown) => {
      toast.error(getTaskMutationErrorMessage(error, "Failed to create task"));
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      taskId,
      data,
    }: {
      taskId: string;
      data: Record<string, unknown>;
    }) =>
      await axiosClient({
        method: "PUT",
        url: ENDPOINTS.TASKS.UPDATE_TASK(taskId),
        data,
      }),
    onSuccess: () => {
      toast.success("Task updated successfully");
      queryClient.invalidateQueries({
        queryKey: [TANSTACK_KEYS.TASK.ALL, TANSTACK_KEYS.TASK.DETAIL],
      });
    },
    onError: (error: unknown) => {
      toast.error(getTaskMutationErrorMessage(error, "Failed to update task"));
    },
  });
};

export const useUpdateTaskChecklist = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      taskId,
      todoChecklist,
    }: {
      taskId: string;
      todoChecklist: { _id: string; text: string; completed: boolean }[];
    }) =>
      await axiosClient({
        method: "PUT",
        url: ENDPOINTS.TASKS.UPDATE_TODO_CHECKLIST(taskId),
        data: { todoChecklist },
      }),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: [TANSTACK_KEYS.TASK.DETAIL, variables.taskId],
      });
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (taskId: string) =>
      await axiosClient({
        method: "DELETE",
        url: ENDPOINTS.TASKS.DELETE_TASK(taskId),
      }),
    onError: (error: unknown) => {
      toast.error(getTaskMutationErrorMessage(error, "Failed to delete task"));
    },
    onSuccess: () => {
      toast.success("Task deleted successfully");
      queryClient.invalidateQueries({
        queryKey: [TANSTACK_KEYS.TASK.ALL, TANSTACK_KEYS.TASK.DETAIL],
      });
    },
  });
};

export const useGetTaskById = (taskId: string) => {
  return useQuery<Task>({
    queryKey: [TANSTACK_KEYS.TASK.DETAIL, taskId],
    queryFn: async () =>
      await axiosClient({
        method: "GET",
        url: ENDPOINTS.TASKS.GET_TASK_BY_ID(taskId),
      }),
    enabled: !!taskId,
  });
};

export const useDeleteTaskById = (taskId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () =>
      await axiosClient({
        method: "DELETE",
        url: ENDPOINTS.TASKS.DELETE_TASK(taskId),
      }),
    onSuccess: () => {
      toast.success("Task deleted successfully");
      queryClient.invalidateQueries({ queryKey: [TANSTACK_KEYS.TASK.ALL] });
    },
    onError: (error: unknown) => {
      toast.error(getTaskMutationErrorMessage(error, "Failed to delete task"));
    },
  });
};
