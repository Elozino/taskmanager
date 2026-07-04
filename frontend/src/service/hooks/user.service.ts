import {
  queryClient,
  useCustomTanstackMutation,
  useCustomTanstackQuery,
} from "@/config/tanstack-query";
import { ENDPOINTS, TANSTACK_KEYS } from "../endpoints";
import { axiosClient } from "@/config/axios";
import { showToast } from "@/config/toast";

export const useGetAllUsers = () => {
  return useCustomTanstackQuery<GetAllUsersResponseDTO[], Error>({
    queryKey: [TANSTACK_KEYS.USER.ALL_USERS],
    queryFn: async () =>
      await axiosClient<GetAllUsersResponseDTO[]>({
        url: ENDPOINTS.USERS.GET_ALL_USERS,
        method: "GET",
      }),
  });
};

export interface GetAllUsersResponseDTO {
  _id: string;
  name: string;
  email: string;
  profileImageUrl: null | string;
  role: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  pendingTasks: number;
  inProgressTasks: number;
  completedTasks: number;
}

export const useUpdateUserRole = () => {
  return useCustomTanstackMutation<
    { message: string; user: GetAllUsersResponseDTO },
    Error,
    { userId: string; role: "admin" | "member" }
  >({
    mutationFn: async ({ userId, role }) =>
      axiosClient({
        url: ENDPOINTS.USERS.UPDATE_USER_ROLE(userId),
        method: "PATCH",
        data: { role },
      }),
    onSuccess: (data) => {
      showToast(data.message, { type: "success" });
      queryClient.invalidateQueries({
        queryKey: [TANSTACK_KEYS.USER.ALL_USERS],
      });
    },
    onError: (error) => {
      showToast(error?.message, { type: "error" });
    },
  });
};
