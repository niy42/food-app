/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { usePush } from "@/utils/usePush";
import { getTempPantry, getTempSub, setTempPantry } from "@/utils/utils";
import { AuthRoutes } from "@/routes/auth.routes";
import {
  createBusinessPantry,
  NewPantryProps,
} from "@/service/business.service";
import { options } from "@/screens/CreatePantry/create-pantry.constant";
import useUser from "@/utils/useUser";
import { useToast } from "@/utils/useToast";

const usePantryReview = () => {
  const { successToast, errorToast, infoToast } = useToast();
  const { setReduxUserPantry } = useUser();
  const [pantries, setPantries] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPantry, setSelectedPantry] = useState<any>({});
  const { handleNavigation } = usePush();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const tempSub = getTempSub();
  const selectedSub = options.find((item: any) => (item.value === tempSub));

  const openModal = (item: any) => {
    setIsModalOpen(true);
    setSelectedPantry(item);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };

  const onHandleDelete = () => {
    setPantries(pantries.filter((item: any) => item.id !== selectedPantry?.id));
    closeModal();
  };

  const handleNavigateToDelivery = async () => {
        if (pantries.length <= 1) {
          return infoToast("Select at least one item in your pantry");
        }
    setIsLoading(true);
    setTempPantry(pantries);
    try {
      const reqData: NewPantryProps = {
        preferred_budget: selectedSub?.value as
          | "STANDARD"
          | "DELUXE"
          | "DELUXE EXTRA"
          | "PREMIUM",
          pantryItemIds: pantries.map((item: any) => item.id),
      };
      await createBusinessPantry(reqData);
      // setReduxUserPantry(data);
      handleNavigation(AuthRoutes.deliveryDetails);
      successToast("Pantry added successfully");
    } catch (error: any) {
      console.log(error.message);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    const selectedPantries = getTempPantry();
    setPantries(selectedPantries ? selectedPantries : []);
  }, []);

  return {
    openModal,
    closeModal,
    isModalOpen,
    handleNavigation,
    pantries,
    onHandleDelete,
    handleNavigateToDelivery,
    isLoading,
  };
};

export default usePantryReview;
