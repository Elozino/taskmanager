import { useCustomTanstackQuery } from "@/config/tanstack-query";
import { ENDPOINTS, TANSTACK_KEYS } from "../endpoints";
import { axiosClient } from "@/config/axios";

export const useGetAllUsers = () => {
  return useCustomTanstackQuery({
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
