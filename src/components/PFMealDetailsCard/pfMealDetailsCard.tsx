/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { FC, useState, Dispatch } from "react";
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
import { CashViewer } from "../CashViewer";
import { PFModal } from "../PFModal";
import CancelIcon from "@/assets/svg/x-cancel.svg";
import Product from "@/assets/image/qtyImage.jpg";
import Image from "next/image";
import { PFTextField } from "../PFTextField/pfTextField";
import { addToCheckout } from "@/service/order.service";
import { useToast } from "@/utils/useToast";

export interface PFMealDetailsCardProps {
  containerClassName?: string;
  data?: any;
  setUserTabCheckout: Dispatch<any>;
}

export const PFMealDetailsCard: FC<PFMealDetailsCardProps> = ({
  containerClassName,
  data,
  setUserTabCheckout,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState<any>(null);
  const [value, setValue] = useState(1);
  const { successToast } = useToast();

  const openModal = (item: any) => {
    if (!meal?.isActive) {
      return;
    } else {
      setSelectedMeal(item);
      setIsOpen(true);
    }
  };
  const meal = data?.pantryItem;

  const daysOrder = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  function formatDays(days: any) {
    if (!days || days.length === 0) {
      return ""; // Handle empty or null input
    }

    const sortedDays = days.sort(
      (a: any, b: any) => daysOrder.indexOf(a) - daysOrder.indexOf(b)
    );
    return sortedDays
      .map((day: any) => day.charAt(0) + day.slice(1).toLowerCase())
      .join(", ");
  }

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

  return (
    <>
      <Card
        className={`rounded-2xl relative text-white ${
          styles.bg_IMG
        } ${containerClassName} ${
          !meal?.isActive && "opacity-60 cursor-not-allowed"
        }`}
        sx={{
          maxWidth: 360,
          height: 400,
          backgroundImage: `url(${
            encodeURI(meal?.imageUrl) || "../../assets/image/pf-default.jpg"
          })`,
        }}
      >
        <CardContent className="absolute h-full w-full p-3">
          <Box className="flex justify-end w-full">
            {meal?.isActive ? (
              <CashViewer
                amount={meal?.price}
                className="bg-white text-textColor text-xs py-1 px-2 rounded-full"
                valueClassName="font-semibold"
                symbolClassName="font-semibold"
              />
            ) : (
              <Typography className="font-semibold bg-white text-error700 text-xs py-1 px-2 rounded-full">
                Inactive
              </Typography>
            )}
          </Box>
          <Box className=" absolute bottom-3 w-full">
            <Box className="flex flex-row justify-between gap-x-3 items-center pr-3">
              <Box className="flex flex-col gap-y-[5px]">
                <Typography className="font-semibold text-xs">
                  {meal?.name}
                </Typography>
                <Typography className="text-xs text-otpBorder">
                  {formatDays(data.delivery_frequency)}
                </Typography>
              </Box>

              {meal?.isActive && (
                <CardActionArea
                  className="basis-[15%] mr-3 rounded-full"
                  onClick={() => openModal(meal)}
                >
                  <Box className="bg-orange rounded-full h-9 w-9 flex items-center justify-center">
                    <AddIcon className="" />
                  </Box>
                </CardActionArea>
              )}
            </Box>
          </Box>
        </CardContent>
        <Box className={`${styles.Linear_gradient_card} h-full w-full`}></Box>
      </Card>
      <PFModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
        className="rounded-2xl w-[400px]"
      >
        <div className="flex flex-col gap-y-6">
          <div className="flex flex-row items-start justify-between">
            <div className="flex flex-col gap-y-1">
              <Typography className="font-bold !font-cormorant">
                Quantity
              </Typography>
              <Typography className="text-xs text-textColorGray500">
                Add quantity of this meal
              </Typography>
            </div>
            <CancelIcon
              onClick={() => {
                setIsOpen(false);
              }}
            />
          </div>
          <div className="flex flex-col gap-y-3">
            <div className="flex flex-row gap-x-2">
              <Image
                src={meal?.imageUrl || Product}
                alt="qty-image"
                className="h-11 w-11 rounded-lg"
                width={100}
                height={100}
              />
              <div className="flex flex-col gap-y-1">
                <Typography className="!font-cormorant font-semibold">
                  {selectedMeal?.name}
                </Typography>
                <CashViewer
                  amount={selectedMeal?.price}
                  valueClassName="text-textColorGray500 text-xs"
                  symbolClassName="text-textColorGray500 text-xs"
                />
              </div>
            </div>
            <PFTextField
              type="number"
              endIcon={<span>Qty</span>}
              value={value}
              onChange={(e: any) => {
                const value = Math.max(1, parseInt(e.target.value || "", 10));
                setValue(value);
              }}
            />
          </div>
          <div className="flex flex-row gap-x-2">
            <button
              className="flex-1 border border-solid border-otpBorder rounded-full font-semibold text-xs py-[5px] px-3"
              onClick={() => {
                setIsOpen(false);
              }}
            >
              Cancel
            </button>
            <button
              className="flex-1 font-semibold text-xs text-white bg-orange rounded-full py-[5px] px-3"
              onClick={handleAddToCheckout}
            >
              {isLoading ? (
                <CircularProgress className="text-white" size={24} />
              ) : (
                "Add to checkout"
              )}
            </button>
          </div>
        </div>
      </PFModal>
    </>
  );
};
