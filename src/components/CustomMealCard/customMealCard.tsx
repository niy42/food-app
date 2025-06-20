/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { FC, ReactNode, useState, Dispatch } from "react";
import {
  Box,
  CardActionArea,
  CircularProgress,
  Typography,
} from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import styles from "./pfMediaDetailsCard.module.css";
import AddIcon from "@mui/icons-material/Add";
import CheckOutlined from "@/assets/svg/checkedCirlcleOutlined.svg";
import { CashViewer } from "../CashViewer";
import Image from "next/image";
import ClockIcon from "@/assets/svg/clock.svg";
import ChefImage from "@/assets/svg/chef-hat.svg";
import useCustomMealCard from "./hooks/useCustomMealCard";
import { PFTextArea } from "../PFTextArea/pfTextArea";
import DefaultImage from "@/assets/image/pf-default.jpg";
import { MealDetailsModal } from "../MealDetailsModal";
import { DietaryNeeds } from "../DietaryNeeds";
import { capitalizeFirstLetter, truncateText } from "@/utils/helpers";

export interface CustomMealCardProps {
  containerClassName?: string;
  data: any;
  onClickCard?: () => void;
  onClickButton?: () => void;
  customActionIcon?: ReactNode;
  sx?: any;
  isSelected?: boolean;
  isActionable?: boolean;
}

export const CustomMealCard: FC<CustomMealCardProps> = ({
  containerClassName,
  data,
  sx,
  onClickCard,
  isSelected,
  onClickButton,
  customActionIcon,
  isActionable = true,
}) => {
  const meal = !!data?.pantryItem ? data?.pantryItem : data;

  const { onClose, onOpen, isOpen } = useCustomMealCard();

  return (
    <>
      <Card
        className={`rounded-2xl relative text-white ${containerClassName} ${
          !meal?.isActive && "opacity-60 cursor-not-allowed overflow-hidden"
        }`}
        elevation={0}
        sx={{
          width: "100%",
          height: "100%",
          backgroundColor: "#FFFFFF",
          ...sx,
        }}
        role="button"
        tabIndex={0}
        onClick={(e: React.MouseEvent) => {
          e.stopPropagation();
          onOpen();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
      >
        <Box className="">
          <CardContent className="flex flex-col p-3">
            <Box className="relative w-full h-[170px] rounded-lg overflow-hidden">
              <Image
                src={meal?.imageUrl || DefaultImage}
                alt={meal?.name || "Meal Image"}
                fill
                style={{ objectFit: "cover" }}
              />

              {/* Price Badge */}
              <Box className="absolute top-2 right-2 z-10">
                {meal?.isActive ? (
                  <CashViewer
                    amount={meal?.price}
                    className="bg-white text-textColor text-xs py-1 px-2 rounded-full shadow-sm"
                    valueClassName="font-semibold"
                    symbolClassName="font-semibold"
                  />
                ) : (
                  <Typography className="font-semibold bg-white text-error700 text-xs py-1 px-2 rounded-full shadow-sm">
                    Inactive
                  </Typography>
                )}
              </Box>
            </Box>

            {/* Content Section */}
            <Box className="flex flex-col gap-y-2 mt-4">
              <Typography className="font-bold text-textColor text-[16px] leading-[22px] h-11 text-wrap">
                {meal?.name
                  ? truncateText(capitalizeFirstLetter(meal?.name), 40)
                  : ""}
              </Typography>

              <Typography className="text-textColorGray500 font-light text-[12px] leading-[16px] h-8 text-wrap">
                {meal?.description ? truncateText(meal?.description, 100) : ""}
              </Typography>

              <Box className="flex flex-wrap gap-2 my-1">
                <DietaryNeeds meal={meal} />
              </Box>
              <Box className="h-5 flex gap-x-1 items-start justify-start text-textOrange500">
                <ChefImage className="h-4 w-4" theme="primary" />
                <Typography className="text-[12px]">
                  {meal?.vendor || meal?.business?.name}
                </Typography>
              </Box>

              {/* Footer Actions */}
              <Box className="relative flex items-center text-textColorGray500 justify-between h-6 pt-2">
                <Typography className="flex items-center gap-x-2 text-[12px] leading-[16px]">
                  {meal?.preparation_time && (
                    <>
                      <ClockIcon
                        className="h-4 w-4 flex-shrink-0"
                        theme="primary"
                      />
                      <span>Prep time: {meal?.preparation_time} mins</span>
                    </>
                  )}
                  {/* <Typography className="flex items-center gap-x-2 text-[12px]">
                      <StarIcon className="h-4 w-4" theme="primary" />
                      <span>4.5</span>
                    </Typography> */}
                </Typography>

                <Box className="absolute right-0 bottom-3 flex items-center gap-x-2">
                  {meal?.isActive && (
                    <CardActionArea
                      onClick={(e: React.MouseEvent) => {
                        e.stopPropagation();
                        onClickButton?.();
                      }}
                      className="bg-orange rounded-full h-12 w-12 flex items-center justify-center"
                      aria-label="Open meal details"
                    >
                      {customActionIcon ? (
                        customActionIcon
                      ) : isSelected ? (
                        <CheckOutlined className="text-white h-6 w-6" />
                      ) : (
                        <AddIcon className="text-white h-6 w-6" />
                      )}
                    </CardActionArea>
                  )}
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Box>
      </Card>
      <MealDetailsModal
        onClose={onClose}
        meal={data}
        isOpen={isOpen}
        isSelected={isSelected}
        addToPantry={() => {
          onClickButton?.();
          onClose();
        }}
        isActionable={isActionable}
      />
    </>
  );
};

export default CustomMealCard;
