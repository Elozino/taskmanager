import { axiosClient } from "@/config/axios";
import { useMutation } from "@tanstack/react-query";
import { ENDPOINTS } from "../endpoints";
import toast from "react-hot-toast";

export const useDownloadUsersReport = () => {
  return useMutation({
    mutationFn: async () =>
      await axiosClient<string>({
        url: ENDPOINTS.REPORTS.EXPORT_USERS,
        responseType: "blob",
      }),
    onSuccess: (data) => {
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement("a");
      link.href = url;
      link.download = "users-details.xlsx";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

export const useDownloadTasksReport = () => {
  return useMutation({
    mutationFn: async () =>
      await axiosClient<string>({
        url: ENDPOINTS.REPORTS.EXPORT_TASKS,
        responseType: "blob",
      }),
    onSuccess: (data) => {
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement("a");
      link.href = url;
      link.download = "tasks-details.xlsx";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
