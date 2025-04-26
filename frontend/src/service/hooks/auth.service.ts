import { axiosClient } from "@/config/axios";
import { useCustomTanstackMutation } from "@/config/tanstack-query";
import { ENDPOINTS } from "../endpoints";
import { setItem } from "@/config/storage";
import { useNavigate } from "react-router-dom";
import { showToast } from "@/config/toast";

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
  email: string
  password: string
  name: string;
  adminInviteToken : string;
}

export const useRegister = () => {
  const navigate = useNavigate();
  const mutation = useCustomTanstackMutation<
    { token: string; role: string },
    Error,
    SignUpPayload
  >({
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
