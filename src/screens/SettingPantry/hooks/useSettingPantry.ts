/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { useEffect, useState } from "react";
import { options } from "../setting-pantry.constant";
import useUser from "@/utils/useUser";
import {
  deleteBusinessPantry,
  getBusinessPantry,
} from "@/service/business.service";
import { useToast } from "@/utils/useToast";

const useSettingPantry = () => {
  const { business } = useUser();
  const { errorToast, successToast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<any>(
    options.find((item) => item.value === business?.preferred_budget) ||
      options[0]
  );
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [businessPantry, setBusinessPantry] = useState<any | null>(null);
  const [selectedPantry, setSelectedPantry] = useState<any | null>(null);


  const openModal = () => {
    setIsDeleteModalOpen(true);
  };

  const openPantryModal = (item: any) => {
    setIsDeleteModalOpen(true);
    setSelectedPantry(item);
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

  const fetchPantry = async () => {
    try {
      const { data } = await getBusinessPantry();
      setBusinessPantry(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeletePantry = async () => {
    try {
      const reqData = {
        pantryItemIds: [selectedPantry.id],
      };
      const { data } = await deleteBusinessPantry(reqData);
      console.log(data);
      successToast("Pantry has been deleted!");
      closeModal();
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
  };

  useEffect(() => {
    fetchPantry();
  }, []);

  return {
    onSelect,
    alignDialog,
    offset,
    textFieldProps,
    selectedPlan,
    options,
    isDeleteModalOpen,
    openModal,
    openPantryModal,
    closeModal,
    pantry: businessPantry,
    handleDeletePantry,
    selectedPantry,
  };
};

export default useSettingPantry;
