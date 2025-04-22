/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import Image from "next/image";
import React from "react";
import DefaultImage from "@/assets/image/pf-default.jpg";
import { Box, Typography } from "@mui/material";
import { CashViewer } from "../CashViewer";
import Checkbox from "@/assets/svg/Checkbox.svg";
import MealHat from "@/assets/svg/chef-hat.svg";
import SpicyIcon from "@/assets/svg/pepper.svg";
import VeganIcon from "@/assets/svg/vegan.svg";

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
    <Box className="flex flex-col gap-y-2">
      <Box className="relative aspect-square">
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
            <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
          )}
        </button>
      </Box>
      <Box className="flex flex-col gap-y-2">
        <Typography className="text-sm font-medium">{meal.name}</Typography>
        <Typography className="text-xs text-textColorGray500">
          A rich blend of seasoned Irish potatoes, minced to perfection. served
          with tender, spiced gizzard and crunchy toppings
        </Typography>
        <Box className="flex flex-row gap-x-2">
          <Typography className="flex flex-row gap-x-2 items-center text-xs py-1 px-2 bg-textInitialGrey text-textColorGray500 rounded-lg">
            <SpicyIcon />
            Spicy
          </Typography>
          <Typography className="flex flex-row gap-x-2 items-center text-xs py-1 px-2 bg-textInitialGrey text-textColorGray500 rounded-lg">
            {" "}
            <VeganIcon />
            Vegan
          </Typography>
        </Box>
        <Typography className="flex flex-row gap-x-1 items-center text-textOrange500 text-xs font-medium">
          <MealHat className="text-textOrange500" /> {meal.vendorName}
        </Typography>
        <CashViewer
          amount={meal.price}
          symbolClassName="text-textColorGray500 text-xs font-medium"
          valueClassName="text-textColorGray500 text-xs font-medium"
        />
      </Box>
    </Box>
  );
};

export default SelectiveMealCard;
