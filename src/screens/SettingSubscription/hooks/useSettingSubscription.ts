/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { options } from "@/screens/CreatePantry/create-pantry.constant";
import useUser from "@/utils/useUser";
import { useState } from "react";

const useSettingSubscription = () => {
  const {business} = useUser();
  const [selectedPlan, setSelectedPlan] = useState(options[0]);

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
    errorText:
      "Please note that your pantry would be updated when your budget is changed",
    errorTextClassName: "!mt-0 !text-textColorGray500 !font-light sm:hidden",
  };

  const onSelect = (value: any, option: any) => {
    setSelectedPlan({ name: option.name, value: option.value });
  };

  return {
    selectedPlan,
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    business
  };
};

export default useSettingSubscription;
