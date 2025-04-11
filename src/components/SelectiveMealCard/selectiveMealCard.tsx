/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import Image from "next/image";
import React from "react";
import DefaultImage from "@/assets/image/pf-default.jpg";
import { Typography } from "@mui/material";
import { CashViewer } from "../CashViewer";
import Checkbox from "@/assets/svg/Checkbox.svg";
import MealHat from "@/assets/svg/chef-hat.svg";

const SelectiveMealCard = ({
  meal,
  handleSelectedMeal,
  selectedMeal,
}: {
  meal: any;
  handleSelectedMeal: (item: any) => void;
  selectedMeal: any;
}) => {
  console.log(selectedMeal);
  return (
    <div className="flex flex-col gap-y-2">
      <div className="relative aspect-square">
        <Image
          src={DefaultImage}
          alt="pantry-img"
          className="w-full h-full object-cover rounded-lg"
          width={150}
          height={150}
        />
        <button
          className="absolute rounded-full top-1 right-1 h-7 w-7 flex items-center justify-center bg-white"
          onClick={() => handleSelectedMeal(meal)}
        >
          {!!(selectedMeal || [])
            .map((item: any) => item.id)
            .includes(meal.id) ? (
            <Checkbox />
          ) : (
            <span className="!w-4 !h-4 rounded-full border border-solid border-orange" />
          )}
        </button>
        <Typography className="p-2 rounded-[32px] flex flex-row gap-x-1 absolute bottom-3 left-3 bg-orange/60 text-white text-[9px] font-medium">
          <MealHat /> {meal.vendorName}
        </Typography>
      </div>
      <div className="flex flex-col gap-y-1">
        <Typography className="text-sm font-medium">{meal.name}</Typography>
        <CashViewer
          amount={meal.price}
          symbolClassName="text-textColorGray500 text-xs font-medium"
          valueClassName="text-textColorGray500 text-xs font-medium"
        />
      </div>
    </div>
  );
};

export default SelectiveMealCard;
