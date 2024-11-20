import { ToastType } from "@/components/PFToast";
import { setToastData } from "@/redux/slice/toast.slice";
import { useDispatch } from "react-redux";

interface ToastProps {
  type?: ToastType;
  duration?: number;
  showDismissButton?: boolean;
}

export const useToast = () => {
  const reduxDispatch = useDispatch();

  function toast(message: string, options?: ToastProps) {
    reduxDispatch(setToastData({ message, ...options }));
  }

  function errorToast(message: string, options?: ToastProps) {
    reduxDispatch(
      setToastData({
        ...options,
        message,
        type: ToastType.error,
      })
    );
  }

  function successToast(message: string, options?: ToastProps) {
    reduxDispatch(
      setToastData({
        ...options,
        message,
        type: ToastType.success,
      })
    );
  }

  function infoToast(message: string, options?: ToastProps) {
    reduxDispatch(
      setToastData({
        ...options,
        message,
        type: ToastType.info,
      })
    );
  }

  function warningToast(message: string, options?: ToastProps) {
    reduxDispatch(
      setToastData({
        ...options,
        message,
        type: ToastType.warning,
      })
    );
  }

  return { toast, infoToast, errorToast, successToast, warningToast };
};
