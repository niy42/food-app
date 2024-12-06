/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { useState } from "react";
import { options } from "../setting-pantry.constant";
import useUser from "@/utils/useUser";

const useSettingPantry = () => {
  const { business } = useUser();
  const [selectedPlan, setSelectedPlan] = useState<any>(options.find((item) => item.value === business?.preferred_budget) || options[0]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const openModal = () => {
    setIsDeleteModalOpen(true);
  };

  const closeModal = () => {
    setIsDeleteModalOpen(false);
  };

  const onSelect = (value: any, option: any) => {
    setSelectedPlan({
      name: option.name,
      value: option.value,
    });
  };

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
  };

  return {
    onSelect,
    alignDialog,
    offset,
    textFieldProps,
    selectedPlan,
    options,
    isDeleteModalOpen,
    openModal,
    closeModal,
  };
};

export default useSettingPantry;
