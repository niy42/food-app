/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { NOTIFICATION_TIMING } from "../settings.notification.constant";
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { notificationSettings } from "@/service/business.service";
import useUser from "@/utils/useUser";
import { useToast } from "@/utils/useToast";

const useSettingsNotifications = () => {
  const { setReduxUserBusiness, business } = useUser();
  const [selectedPlan, setSelectedPlan] = useState(NOTIFICATION_TIMING[0]);
  const [pushValue, setPushValue] = useState(true);
  const [emailValue, setEmailValue] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { errorToast, successToast } = useToast();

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
    labelClassName: "text-xs text-textColorGray500 font-medium !mb-2",
    value: selectedPlan?.name,
  };

  const handleNotification = async ({
    email,
    push,
  }: {
    email: boolean;
    push: boolean;
  }) => {
    setIsLoading(true);
    try {
      const reqData = {
        allowEmailNotification: email,
        allowPushNotification: push,
        orderNotificationTime: selectedPlan.value as number,
      };
      const { data } = await notificationSettings(reqData);
      setReduxUserBusiness(data);
      successToast("Notification settings updated!");
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  const onSelect = (value: any, option: any) => {
    setSelectedPlan({ name: option.name, value: option.value });
  };

  const onPushChange = () => {
    setPushValue(!pushValue);
  };

  const onEmailChange = () => {
    setEmailValue(!emailValue);
  };

  const handleNotificationChanges = () => {
    handleNotification({ email: emailValue, push: pushValue });
  };

  console.log(business)

  useEffect(() => {
    setPushValue(!!business?.allowPushNotification);
    setEmailValue(!!business?.allowEmailNotification);
    setSelectedPlan(
      NOTIFICATION_TIMING.find(
        (item) => item.value === business?.orderNotificationTime
      ) || NOTIFICATION_TIMING[0]
    );
  }, [
    business?.allowEmailNotification,
    business?.allowPushNotification,
    business?.orderNotificationTime,
  ]);

  return {
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    selectedPlan,
    onPushChange,
    onEmailChange,
    pushValue,
    emailValue,
    handleNotificationChanges,
    isLoading,
  };
};

export default useSettingsNotifications;
