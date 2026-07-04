import { axiosClient } from "@/config/axios";
import { setItem } from "@/config/storage";
import {
  queryClient,
  useCustomTanstackMutation,
  useCustomTanstackQuery,
} from "@/config/tanstack-query";
import { showToast } from "@/config/toast";
import { useAuthContext, User } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ENDPOINTS } from "../endpoints";
import { Roles } from "@/routes/PrivateRoutes";

export interface LoginPayload {
  email: string;
  password: string;
}

export const useLogin = () => {
  const navigate = useNavigate();
  const { updateUser } = useAuthContext();
  const mutation = useCustomTanstackMutation<
    GetProfileResponse,
    Error,
    LoginPayload
  >({
    mutationFn: async (data) => {
      return axiosClient({
        method: "POST",
        url: ENDPOINTS.AUTH.LOGIN,
        data,
      });
    },
    onSuccess: (data) => {
      if (data?.token) {
        setItem("token", data.token);
        updateUser(data);
        if (data?.role === "admin") {
          navigate("/admin/dashboard", { replace: true });
        } else {
          navigate("/user/dashboard", { replace: true });
        }
      }
    },
    onError: (error) => {
      showToast(error?.message, { type: "error" });
    },
  });

  return mutation;
};

export interface SignUpPayload {
  email: string;
  password: string;
  name: string;
  adminInviteToken: string;
  profileImageUrl: string;
}

export const useRegister = () => {
  const navigate = useNavigate();
  const { updateUser } = useAuthContext();
  const mutation = useCustomTanstackMutation<User, Error, SignUpPayload>({
    mutationFn: async (data) => {
      return axiosClient({
        method: "POST",
        url: ENDPOINTS.AUTH.REGISTER,
        data,
      });
    },
    onSuccess: (data) => {
      if (data?.token) {
        setItem("token", data.token);
        updateUser(data);
        if (data?.role === "admin") {
          navigate("/admin/dashboard", { replace: true });
        } else {
          navigate("/user/dashboard", { replace: true });
        }
      }
    },
    onError: (error) => {
      showToast(error?.message, { type: "error" });
    },
  });

  return mutation;
};

export interface GetProfileResponse {
  _id: string;
  email: string;
  password?: string;
  name: string;
  profileImageUrl: string | null;
  role: Roles;
  token?: string;
}

export const useGetProfile = () => {
  const query = useCustomTanstackQuery<User>({
    queryKey: [ENDPOINTS.AUTH.GET_PROFILE],
    queryFn: async () =>
      await axiosClient({
        method: "GET",
        url: ENDPOINTS.AUTH.GET_PROFILE,
      }),
    enabled: !!localStorage.getItem("token"),
  });

  return query;
};

export interface UpdateProfilePayload {
  name: string;
  email: string;
  password?: string;
  profileImageUrl?: string | null;
}

export const useUpdateProfile = () => {
  const { updateUser } = useAuthContext();

  return useCustomTanstackMutation<GetProfileResponse & { token: string }, Error, UpdateProfilePayload>({
    mutationFn: async (data) =>
      axiosClient({
        method: "PUT",
        url: ENDPOINTS.AUTH.UPDATE_PROFILE,
        data,
      }),
    onSuccess: (data) => {
      updateUser(data);
      queryClient.invalidateQueries({ queryKey: [ENDPOINTS.AUTH.GET_PROFILE] });
      showToast("Profile updated successfully", { type: "success" });
    },
    onError: (error) => {
      showToast(error?.message, { type: "error" });
    },
  });
};

export const useUploadImage = () => {
  return useCustomTanstackMutation<{ imageUrl: string }, Error, File>({
    mutationFn: async (image) => {
      const formData = new FormData();
      formData.append("image", image);
      return axiosClient({
        method: "POST",
        url: ENDPOINTS.IMAGE.UPLOAD_IMAGE,
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    },
    onError: (error) => {
      showToast(error?.message, { type: "error" });
    },
    onSuccess: (data) => {
      showToast("Image uploaded successfully", { type: "success" });
      return data;
    },
  });
};
