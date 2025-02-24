"use client";

/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { setRole } from "@/utils/utils";
import { usePush } from "@/utils/usePush";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { useState } from "react";
import { deliverySettings } from "@/service/business.service";
import useUser from "@/utils/useUser";
import { useToast } from "@/utils/useToast";

export const useDeliveryDetails = () => {
  const { infoToast } = useToast();
  const { handleNavigation } = usePush();
  const { setReduxUserBusiness } = useUser();
  const [address, setAddress] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [days, setDays] = useState<string[]>([]);
  const [period, setPeriod] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const stateOptions = [
    {
      name: "Abuja",
      value: "Abuja",
    },
    {
      name: "Ibadan",
      value: "Ibadan",
    },
    {
      name: "Lagos",
      value: "Lagos",
    },
  ];

  const countryOptions = [
    {
      name: "Nigeria",
      value: "Nigeria",
    },
  ];

  const stateTextFieldProps: PFTextFieldProps = {
    placeholder: "State",
    className: "h-8 text-sm",
    inputClasses: "h-8 text-sm",
  };

  const countryTextFieldProps: PFTextFieldProps = {
    placeholder: "Nigeria",
    className: "h-8 text-sm",
    inputClasses: "h-8 text-sm",
  };

  const goToDashboard = async () => {
    if (days.length < 1 || period.length < 1) {
      return infoToast("Select at least one delivery day or delivery window");
    }
    if (address === "") {
      return infoToast("Enter your address");
    }
    setIsLoading(true);
    try {
      const reqData = {
        address,
        state,
        country,
        delivery_frequency: days,
        delivery_window: period,
      };
      const { data } = await deliverySettings(reqData);
      await setReduxUserBusiness(data);
      setRole("admin");
      handleNavigation(DashboardRoutes.root);
    } catch (error) {
      console.log(error);
    }
    setIsLoading(false);
  };

  const onSelectState = (value: string, option: any) => {
    setState(option.value);
  };

  const onSelectCountry = (value: string, option: any) => {
    setCountry(option.value);
  };

  const handleDayChange = (e: any, data: string) => {
    if (e.target.value) {
      setDays([...days, data]);
    } else {
      setDays(days.filter((item) => item !== data));
    }
  };

  const handlePeriodChange = (e: any, data: string) => {
    if (e.target.value) {
      setPeriod([...period, data]);
    } else {
      setPeriod(period.filter((item) => item !== data));
    }
  };

  const handleSkip = () => {
    handleNavigation(DashboardRoutes.root);
  };

  return {
    onSelectState,
    onSelectCountry,
    stateOptions,
    countryOptions,
    stateTextFieldProps,
    countryTextFieldProps,
    goToDashboard,
    setAddress,
    handleDayChange,
    handlePeriodChange,
    isLoading,
    handleSkip,
  };
};
