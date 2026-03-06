/* eslint-disable @typescript-eslint/no-explicit-any */
import { addToCheckout } from "@/service/order.service";
// import { useDashboardData } from "@/utils/useDashboardData";
import { useToast } from "@/utils/useToast";
import { useState } from "react";

const usePfMealCard = ({ meal }: { meal: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [value, setValue] = useState(1);
  const { successToast } = useToast();
  // const { updateDashboardCheckout, reduxDashboardCount } = useDashboardData();

  const openModal = () => {
    if (!meal?.isActive) {
      return;
    } else {
      setIsOpen(true);
    }
  };

  const handleAddToCheckout = async () => {
    setIsLoading(true);
    const reqData = {
      pantryItemId: meal.id,
      quantity: value,
    };
    try {
      await addToCheckout(reqData);
      setIsOpen(false);
      // updateDashboardCheckout(
      //   reduxDashboardCount?.checkout ? reduxDashboardCount?.checkout + 1 : 0
      // );
      successToast("Meal added to checkout!");
    } catch (error) {
      console.log(error);
    }
    setIsLoading(false);
  };

  const mealData = {
    name: meal?.name || "",
    description: meal?.description || "No description available",
    price: meal?.price || 0,
    imageUrl: meal?.imageUrl || "",
    vendor: meal?.vendor || "Festive Flavors Catering",
    isActive: meal?.isActive || false,
    isDiabetesSugarFree: meal?.isDiabetesSugarFree || false,
    isVegan: meal?.isVegan || false,
    isVegetarian: meal?.isVegetarian || false,
    isSpicy: meal?.isSpicy || false,
    isHalal: meal?.isHalal || false,
  };

  return {
    isOpen,
    isLoading,
    value,
    setValue,
    openModal,
    handleAddToCheckout,
    mealData,
    setIsOpen,
  };
};

export default usePfMealCard;
