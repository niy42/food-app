"use client";

/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { setDashboardTab, setRole } from "@/utils/utils";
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
  const [isLoading, setIsLoading] = useState(false);

  const [selectedDeliveries, setSelectedDeliveries] = useState<
    { weekDay: string; deliveryTime: string }[]
  >([]);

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
    if (selectedDeliveries?.length < 1) {
      return infoToast("Select at least one delivery day or delivery window");
    }
    if (address === "") {
      return infoToast("Enter your address");
    }

    const schedules = selectedDeliveries.reduce(
      (
        acc: any,
        { weekDay, deliveryTime }: { weekDay: string; deliveryTime: string }
      ) => {
        if (!acc?.[weekDay]) {
          acc[weekDay] = [];
        }
        acc[weekDay].push(deliveryTime);
        return acc;
      },
      {}
    );

    setIsLoading(true);
    try {
      const reqData = {
        address,
        state,
        country,
        delivery_schedule: schedules,
      };
      const { data } = await deliverySettings(reqData);
      await setReduxUserBusiness(data);
      setRole("admin");
      setDashboardTab("menu");
      handleNavigation(DashboardRoutes.menu);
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

  const handleSkip = () => {
    setDashboardTab("menu");
    handleNavigation(DashboardRoutes.menu);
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
    isLoading,
    handleSkip,
    address,
    selectedDeliveries,
    setSelectedDeliveries,
  };
};
