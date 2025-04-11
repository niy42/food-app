/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { useState } from "react";
import { options } from "@/screens/CreatePantry/create-pantry.constant";

const useDashboardPantry = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(options[0]);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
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

  const onSelect = async (value: any, option: any) => {
    setSelectedPlan({
      name: option.name,
      value: option.value,
    });
    // await handleFetchSystemPantries({
    //   priceTier: option.value,
    // });
  };

  return {
    openModal,
    closeModal,
    isOpen,
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    selectedPlan,
  };
};

export default useDashboardPantry;
