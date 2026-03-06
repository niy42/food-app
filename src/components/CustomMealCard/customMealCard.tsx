/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { FC, ReactNode } from "react";
import {
  Box,
  CardActionArea,
  cardActionAreaClasses,
  Typography,
} from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import AddIcon from "@mui/icons-material/Add";
import CheckOutlined from "@/assets/svg/checkedCirlcleOutlined.svg";
import { CashViewer } from "../CashViewer";
import Image from "next/image";
import ClockIcon from "@/assets/svg/clock.svg";
import ChefImage from "@/assets/svg/chef-hat.svg";
import useCustomMealCard from "./hooks/useCustomMealCard";
import DefaultImage from "@/assets/image/pf-default.jpg";
import { MealDetailsModal } from "../MealDetailsModal";
import { DietaryNeeds } from "../DietaryNeeds";
// import { capitalizeFirstLetter, truncateText } from "@/utils/helpers";

export interface CustomMealCardProps {
  containerClassName?: string;
  cardActionAreaClasses?: string;
  data: any;
  onClickCard?: () => void;
  onClickButton?: () => void;
  customActionIcon?: ReactNode;
  sx?: any;
  isSelected?: boolean;
  isActionable?: boolean;
}

export const CustomMealCard: FC<CustomMealCardProps> = ({
  cardActionAreaClasses = "",
  containerClassName,
  data,
  sx,
  // onClickCard,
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
          width: "288px",
          height: "100%",
          flexShrink: 0,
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
              <Box className="absolute top-2 right-2">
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
            <Box className="flex flex-col gap-y-2 mt-4 h-[140px] relative">
              <Typography className="!text-xs !font-bold sm:!font-medium !capitalize text-textColor leading-[22px] truncate">
                {meal?.name || ""}
              </Typography>
              <Box className="flex gap-x-1 items-start justify-start text-textOrange500">
                <ChefImage className="h-4 w-4" theme="primary" />
                <Typography className="text-[12px]">
                  {meal?.vendor || meal?.business?.name}
                </Typography>
              </Box>

              <Typography className="text-textColorGray500 font-light text-[12px] leading-[16px] truncate">
                {meal?.description || ""}
              </Typography>

              <Box className="flex flex-wrap gap-2 my-1">
                <DietaryNeeds meal={meal} maxNumberShown={2} />
              </Box>

              {/* Footer Actions */}
              <Box className="flex items-center text-textColorGray500 justify-between h-6 pt-2">
                <Typography className="flex items-center gap-x-2 !text-xs leading-[16px]">
                  {meal?.preparation_time && (
                    <>
                      <ClockIcon
                        className="h-4 w-4 flex-shrink-0"
                        theme="primary"
                      />
                      <span className="text-[10px]">
                        Prep time: {meal?.preparation_time} mins
                      </span>
                    </>
                  )}
                </Typography>

                <Box className="absolute right-0 bottom-0 flex items-center gap-x-2">
                  {meal?.isActive && (
                    <CardActionArea
                      onClick={(e: React.MouseEvent) => {
                        e.stopPropagation();
                        onClickButton?.();
                      }}
                      className={`bg-orange rounded-full h-12 w-12 flex items-center justify-center ${cardActionAreaClasses}`}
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
