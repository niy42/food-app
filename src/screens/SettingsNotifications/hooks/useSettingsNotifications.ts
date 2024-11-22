/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { NOTIFICATION_TIMING } from "../settings.notification.constant";
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";

const useSettingsNotifications = () => {
  const [selectedPlan, setSelectedPlan] = useState(NOTIFICATION_TIMING[0]);

  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    horizontal: "center",
    vertical: "bottom",
  };

  const offset = {
    vertical: 0,
    horizontal: 0,
  };

  const textFieldProps: PFTextFieldProps = {
    className: "!h-8",
    inputClasses: "!h-8",
    label: "When do you want to be notified before an order takes place",
    labelOnTop: true,
    labelClassName: "text-xs text-textColorGray500 font-medium",
  };

  const onSelect = (value: any, option: any) => {
    setSelectedPlan({ name: option.name, value: option.value });
  };

  return {
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    selectedPlan,
  };
};

export default useSettingsNotifications;
