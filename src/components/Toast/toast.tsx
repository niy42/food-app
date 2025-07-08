"use client";

import classNames from "classnames";
import React from "react";

import Snackbar, { SnackbarProps } from "@mui/material/Snackbar";
import { Slide } from "@mui/material";

export enum ToastType {
  error = "danger",
  warning = "warning",
  info = "primary",
  success = "success",
}

export interface ToastProps extends Omit<SnackbarProps, "onClose"> {
  duration?: number;
  action?: React.ReactNode;
  dismissRender?: React.ReactNode;
  showDismissButton?: boolean;
  dismissBtnClassName?: string;
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  action,
  onClose,
  dismissRender,
  dismissBtnClassName,
  showDismissButton = true,
  duration = 3000,
  ...props
}) => {
  return (
    <>
      <Snackbar
        {...props}
        autoHideDuration={duration}
        onClose={() => onClose?.()}
        TransitionComponent={(props) => <Slide {...props} direction="down" />}
        action={
          action ||
          (showDismissButton && (
            <button
              className={classNames(
                "py-1 px-2 opacity-70 text-white",
                dismissBtnClassName
              )}
              onClick={() => onClose?.()}
            >
              {dismissRender || "Dismiss"}
            </button>
          ))
        }
      />
    </>
  );
};
