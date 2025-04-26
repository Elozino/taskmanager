import toast, { ToastOptions } from "react-hot-toast";

export const showToast = (
  message: string,
  option: { type: "error" | "success" | "info" } = { type: "success" },
  toastOptions?: ToastOptions
) => {
  switch (option?.type) {
    case "success":
      return toast.success(message, toastOptions);
    case "error":
      return toast.error(message, toastOptions);
    case "info":
      return toast.custom(message, toastOptions);
    default:
      break;
  }
};
