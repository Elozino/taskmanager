import { axiosClient } from "@/config/axios";
import { useCustomTanstackMutation } from "@/config/tanstack-query";
import { ENDPOINTS } from "../endpoints";
import { setItem } from "@/config/storage";
import { useNavigate } from "react-router-dom";

export interface LoginPayload {
  email: string;
  password: string;
}

export const useLogin = () => {
  const navigate = useNavigate();
  const mutation = useCustomTanstackMutation<
    { token: string; role: string },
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
        if (data?.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/user/dashboard");
        }
      }
    },
    onError: (error) => {
      console.log(error);
    },
  });

  return mutation;
};
