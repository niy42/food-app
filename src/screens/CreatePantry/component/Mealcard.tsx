import React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Pantry from "@/assets/image/pf-default.jpg";
import Checkbox from "@/assets/svg/Checkbox.svg";
import MealHat from "@/assets/svg/chef-hat.svg";
import { DietaryNeeds } from "@/components/DietaryNeeds";
import { CashViewer } from "@/components/CashViewer";

interface Meal {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  price: number;
  isActive: boolean;
  business?: { name: string };
  dietaryNeeds?: string[];
}

interface MealCardProps {
  meal: Meal;
  isSelected: boolean;
  onClick: (meal: Meal) => void;
  className?: string;
}

const MealCard: React.FC<MealCardProps> = ({
  meal,
  isSelected,
  onClick,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col gap-y-2 w-full sm:w-[calc(100%-24px)] md:w-[calc((100%-48px)/2)] lg:w-[calc((100%-64px)/3)] shadow-lg rounded-xl bg-white p-3 ${className}`}
    >
      <div
        className={`relative cursor-pointer ${
          isSelected ? "border border-solid border-warning600" : ""
        } w-full h-[115px] rounded-lg`}
        onClick={() => onClick(meal)}
      >
        {isSelected ? (
          <Checkbox className="absolute top-1 right-1 text-lg border border-solid border-white rounded-full" />
        ) : (
          <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white" />
        )}
        <Image
          src={meal?.imageUrl || Pantry}
          alt={meal?.name || "Meal image"}
          className={`w-full h-full object-cover rounded-lg ${
            !meal?.isActive && "opacity-60 cursor-not-allowed"
          }`}
          width={100}
          height={100}
        />
      </div>
      <Typography
        className={`font-medium text-sm mt-1 ${
          !meal?.isActive && "text-textColorGray500"
        }`}
      >
        {meal?.name || "Unknown Meal"}
      </Typography>
      <Typography className="text-[9px] text-textColorGray500">
        {meal?.description || "No description available"}
      </Typography>
      <Box className="flex flex-row sm:flex-col gap-2">
        <DietaryNeeds meal={meal} />
      </Box>
      {meal?.business?.name && (
        <Typography className="flex flex-row gap-x-1 items-center text-textOrange500 text-[9px] font-medium">
          <MealHat className="text-textOrange500" />
          {meal?.business?.name}
        </Typography>
      )}
      <CashViewer
        amount={meal?.price || 0}
        valueClassName="text-xs font-medium text-textColorGray500"
        symbolClassName="text-xs font-medium text-textColorGray500"
      />
    </div>
  );
};

export default MealCard;
