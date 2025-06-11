/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import React, { FC } from "react";
import Product from "@/assets/image/pf-default.jpg";
import { PFModal } from "../PFModal";
import Halal from "@/assets/svg/waiterlogo.svg";
import VegetarianIcon from "@/assets/svg/vegetarian.svg";
import SugarFreeIcon from "@/assets/svg/sugar-free.svg";
import SpicyIcon from "@/assets/svg/pepper.svg";
import VeganIcon from "@/assets/svg/vegan.svg";
import { capitalizeFirstLetter } from "@/utils/helpers";
import ChefImage from "@/assets/svg/chef-hat.svg";
import { PFButton } from "../PFButton";

interface MealDetailsModalProps {
  meal: any;
  isOpen: boolean;
  isSelected: boolean;
  onClose: () => void;
  addToPantry: () => void;
}

export const MealDetailsModal: FC<MealDetailsModalProps> = ({
  meal,
  isOpen,
  isSelected,
  onClose,
  addToPantry,
}) => {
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
  return (
    <PFModal isOpen={isOpen} onClose={onClose}>
      <Box className="flex flex-row gap-x-6">
        {/* Left Section - Image and Description */}
        <Box className="flex flex-col gap-y-2 basis-[45%] w-full">
          <Box className="w-[400px] h-[250px] overflow-hidden rounded-lg">
            <Image
              src={meal?.imageUrl || Product}
              alt={meal?.name || "Meal Image"}
              className="w-full h-full object-cover rounded-lg"
              width={400}
              height={250}
            />
          </Box>

          <Typography className="text-2xl font-bold text-textColor !font-cormorant">
            {meal?.name || ""}
          </Typography>
          <Typography className="text-sm text-textColorGray600">
            {meal?.description || ""}
          </Typography>
          <Box className="flex flex-wrap gap-2 my-1">{renderTags()}</Box>
          <Box className="flex gap-x-1 items-start justify-start text-textOrange500">
            <ChefImage className="h-4 w-4" theme="primary" />
            <Typography className="text-[12px]">
              {meal?.business?.name || ""}
            </Typography>
          </Box>
          <Box className="flex justify-between items-center flex-row text-textColorGray500 w-[80%]">
            <Typography className="text-xs rounded-full py-1">
              {meal?.category ||
                meal?.price_tier?.map((item: any) =>
                  capitalizeFirstLetter(item)
                )}
            </Typography>
            <Typography className="text-xs text-textColorGray500">
              Preparation time: {meal?.preparation_time || ""} mins
            </Typography>
          </Box>
          <PFButton onClick={addToPantry}>
            {isSelected ? "Remove from" : "Add to"} pantry
          </PFButton>
        </Box>
      </Box>
    </PFModal>
  );
};
