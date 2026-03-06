/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import React, { FC } from "react";
import Product from "@/assets/image/pf-default.jpg";
import { PFModal } from "../PFModal";
import { capitalizeFirstLetter } from "@/utils/helpers";
import ChefImage from "@/assets/svg/chef-hat.svg";
import { PFButton } from "../PFButton";
import { DietaryNeeds } from "../DietaryNeeds";

interface MealDetailsModalProps {
  meal: any;
  isOpen: boolean;
  isSelected?: boolean;
  onClose: () => void;
  addToPantry: () => void;
  isActionable?: boolean;
}

export const MealDetailsModal: FC<MealDetailsModalProps> = ({
  meal,
  isOpen,
  isSelected,
  onClose,
  addToPantry,
  isActionable = true,
}) => {
  return (
    <PFModal isOpen={isOpen} onClose={onClose}>
      <Box className="flex flex-row gap-x-6 w-[400px] sm:w-auto">
        {/* Left Section - Image and Description */}
        <Box className="flex flex-col gap-y-2 w-full">
          <Box className="w-full h-[250px] overflow-hidden rounded-lg">
            <Image
              src={meal?.imageUrl || Product}
              alt={meal?.name || "Meal Image"}
              className="w-full h-full object-cover rounded-lg"
              width={400}
              height={250}
            />
          </Box>

          <Typography className="text-2xl sm:!text-lg font-bold text-textColor !font-cormorant">
            {meal?.name || ""}
          </Typography>
          <Box className="flex gap-x-1 items-start justify-start text-textOrange500">
            <ChefImage className="h-4 w-4" theme="primary" />
            <Typography className="text-[12px]">
              {meal?.business?.name || ""}
            </Typography>
          </Box>
          <Typography className="text-sm text-textColorGray600">
            {meal?.description || ""}
          </Typography>
          <DietaryNeeds meal={meal} truncateTags />
          <Box className="flex justify-between items-center flex-row text-textColorGray500 w-[80%]">
            <Typography className="text-xs rounded-full py-1">
              {meal?.category ||
                meal?.price_tier?.map((item: any) =>
                  capitalizeFirstLetter(item)
                )}
            </Typography>
            {meal?.preparation_time && (
              <Typography className="text-xs text-textColorGray500">
                Preparation time: {meal?.preparation_time || ""} mins
              </Typography>
            )}
          </Box>
          {isActionable && (
            <PFButton onClick={addToPantry}>
              {isSelected ? "Remove from" : "Add to"} pantry
            </PFButton>
          )}
        </Box>
      </Box>
    </PFModal>
  );
};
