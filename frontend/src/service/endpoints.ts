const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

export const BASE_URL = API_BASE_URL.replace(/\/$/, "");

export const ENDPOINTS = {
  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    GET_PROFILE: "/auth/profile",
    UPDATE_PROFILE: "/auth/profile",
  },
  USERS: {
    GET_ALL_USERS: "/users",
    CREATE_USER: "/users",
    GET_USER_BY_ID: (userId: string) => `/users/${userId}`,
    DELETE_USER: (userId: string) => `/users/${userId}`,
    UPDATE_USER: (userId: string) => `/users/${userId}`,
    UPDATE_USER_ROLE: (userId: string) => `/users/${userId}/role`,
  },
  TASKS: {
    GET_ALL_TASKS: "/tasks",
    CREATE_TASK: "/tasks",
    GET_TASK_BY_ID: (taskId: string) => `/tasks/${taskId}`,
    DELETE_TASK: (taskId: string) => `/tasks/${taskId}`,
    UPDATE_TASK: (taskId: string) => `/tasks/${taskId}`,
    UPDATE_TASK_STATUS: (taskId: string) => `/tasks/${taskId}/status`,
    GET_DASHBOARD_DATA: "/tasks/dashboard-data",
    GET_USER_DASHBOARD_DATA: "/tasks/user-dashboard-data",
    UPDATE_TODO_CHECKLIST: (taskId: string) => `/tasks/${taskId}/todo`,
  },
  REPORTS: {
    EXPORT_TASKS: "/report/export/tasks",
    EXPORT_USERS: "/report/export/users",
  },
  IMAGE: {
    UPLOAD_IMAGE: "/auth/upload-image",
  },
};

export const TANSTACK_KEYS = Object.freeze({
  TASK: {
    ALL: "tasks",
    DETAIL: "task-detail",
    DASHBOARD_DATA: "dashboard-data",
  },
  USER: {
    ALL_USERS: "all-users",
    USER_BY_ID: "user-by-id",
  },
  REPORT: {
    TASKS: "tasks-report",
    USERS: "users-report",
  },
});
