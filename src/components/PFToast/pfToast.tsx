"use client";

import { useDispatch, useSelector } from "react-redux";

import { setToastData } from "@/redux/slice/toast.slice";
import { Toast } from "../Toast";
import { StateProps } from "@/utils/interfaces";

export enum ToastType {
  error = "danger",
  warning = "secondary",
  info = "primary",
  success = "success",
}

const toastContentClassNameMap = {
  [ToastType.error]: "!bg-error500",
  [ToastType.info]: "!bg-primary50",
  [ToastType.warning]: "!bg-warning50",
  [ToastType.success]: "!bg-success50 text-textColor text-xs",
};

export const PFToast = () => {
  const { toast } = useSelector((state: StateProps) => state.toast);
  const { message, duration, showDismissButton, type = ToastType.info } = toast;

  const reduxDispatch = useDispatch();

  const handleDismiss = () => {
    reduxDispatch(setToastData({ message: "" }));
  };
  return (
    <Toast
      open={!!message}
      message={message}
      duration={duration}
      onClose={handleDismiss}
      showDismissButton={showDismissButton}
      ContentProps={{
        classes: { root: toastContentClassNameMap[type as ToastType] },
      }}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
      dismissBtnClassName="text-textColor opacity-50"
    />
  );
};
