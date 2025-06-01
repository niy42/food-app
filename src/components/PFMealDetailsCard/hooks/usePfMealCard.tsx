/* eslint-disable @typescript-eslint/no-explicit-any */
import { addToCheckout } from "@/service/order.service";
import { useToast } from "@/utils/useToast";
import { Box, Typography } from "@mui/material";
import React, { useState } from "react";
import Halal from "@/assets/svg/waiterlogo.svg";
import VegetarianIcon from "@/assets/svg/vegetarian.svg";
import SugarFreeIcon from "@/assets/svg/sugar-free.svg";
import SpicyIcon from "@/assets/svg/pepper.svg";
import VeganIcon from "@/assets/svg/vegan.svg";

const usePfMealCard = ({
  meal,
  setUserTabCheckout,
}: {
  meal: any;
  setUserTabCheckout: any;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [value, setValue] = useState(1);
  const { successToast } = useToast();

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
      setUserTabCheckout((prev: number) => prev + 1);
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

  const renderTags: (isCustomLayout?: boolean) => any = (
    isCustomLayout: boolean = false
  ) => {
    const tags = [];

    // console.log("Meal properties for tags:", {
    //   isDiabetesSugarFree: meal?.isDiabetesSugarFree,
    //   isVegan: meal?.isVegan,
    //   isVegetarian: meal?.isVegetarian,
    //   isSpicy: meal?.isSpicy,
    // });

    if (meal?.isHalal) {
      tags.push(
        <Typography
          key="halal"
          className={`flex flex-row gap-x-1 items-center text-xs text-light py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-red-500"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <Halal className="h-3.5 w-3.5" theme="primary" />
          <span style={{ fontWeight: 300 }}>Halal</span>
        </Typography>
      );
    }

    if (meal?.isDiabetesSugarFree) {
      tags.push(
        <Typography
          key="diabetes-sugar-free"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-red-500"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <SugarFreeIcon className="h-3.5 w-3.5" theme="primary" />
          <span style={{ fontWeight: 300 }}>Diabetes/Sugar-free</span>
        </Typography>
      );
    }

    if (meal?.isVegan) {
      tags.push(
        <Typography
          key="vegan"
          className={`flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-green-600"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <VeganIcon className="h-3.5 w-3.5" theme="primary" />
          Vegan
        </Typography>
      );
    }

    if (meal?.isVegetarian) {
      tags.push(
        <Typography
          key="vegetarian"
          className={`flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-green-600"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <VegetarianIcon className="h-3.5 w-3.5" theme="primary" />
          Vegetarian
        </Typography>
      );
    }

    if (meal?.isSpicy) {
      tags.push(
        <Typography
          key="spicy"
          className={
            "flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full bg-textInitialGrey text-textColorGray500"
          }
        >
          <SpicyIcon className="h-3.5 w-3.5" theme="primary" />
          Spicy
        </Typography>
      );
    }

    if (tags.length === 0) {
      return (
        <Box className="flex flex-row gap-x-2 flex-wrap">
          <Typography className="text-xs text-textColor">
            No dietary tags available
          </Typography>
        </Box>
      );
    }

    return <Box className="flex flex-row gap-x-2 flex-wrap">{tags}</Box>;
  };

  return {
    isOpen,
    isLoading,
    value,
    setValue,
    openModal,
    handleAddToCheckout,
    mealData,
    renderTags,
    setIsOpen,
  };
};

export default usePfMealCard;
