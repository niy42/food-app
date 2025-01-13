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
import { addToUserPantry, getUserPantry } from "@/service/user.profile.service";
// import { getSettingPantry } from "@/service/pantry.service";

const useSettingPantry = () => {
  const { business, isAdmin, isEmployee } = useUser();
  const { errorToast, successToast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<any>(
    options.find((item) => item.value === business?.preferred_budget) ||
      options[0]
  );
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [businessPantry, setBusinessPantry] = useState<any | null>(null);
  const [selectedPantry, setSelectedPantry] = useState<any | null>(null);
  const [selectedBusinessPantry, setSelectedBusinessPantry] = useState<any>([]);
  const [userPantry, setUserPantry] = useState<any | null>(null);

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


  // const fetchSystemPantryWithCategories = async () => {
  //   try {
  //     const { data } = await getSettingPantry();
  //     console.log(data);
  //     // setBusinessPantry(data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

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

  const fetchUserPantry = async () => {
    try {
      const { data } = await getUserPantry();
      setUserPantry(data);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddToUserPantry = async (itemData: any) => {
    try {
      const { data } = await addToUserPantry(itemData);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleToggleMenu = async (item: any) => {
    try {
      const itemExists = selectedBusinessPantry?.some(
        (i: any) => i.id === item.id
      );
      setSelectedBusinessPantry(
        itemExists
          ? selectedBusinessPantry?.filter((i: any) => i.id !== item.id)
          : [...(selectedBusinessPantry || []), item]
      );
      if (isEmployee) {
        if (!itemExists) {
          handleAddToUserPantry([item.id]);
          setUserPantry([...(userPantry || []), item]);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (isAdmin) {
    }
    if (isEmployee) {
      fetchUserPantry();
    }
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
    userPantry,
    handleToggleMenu,
    selectedBusinessPantry,
  };
};

export default useSettingPantry;
