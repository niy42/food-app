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
import CancelIcon from "@/assets/svg/cancel-light.svg";
import SpicyIcon from "@/assets/svg/pepper.svg";
import VeganIcon from "@/assets/svg/vegan.svg";
import ClockIcon from "@/assets/svg/clock.svg";
import StarIcon from "@/assets/svg/star.svg";
import PlusIcon from "@/assets/svg/plus.svg";
import MinusIcon from "@/assets/svg/minus.svg";
import Product from "@/assets/image/qtyImage.jpg";
import Image from "next/image";
import { PFTextField } from "../PFTextField/pfTextField";
import { addToCheckout } from "@/service/order.service";
import { useToast } from "@/utils/useToast";
import { PFDropdown } from "../PFDropdown";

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
  const meal = data?.pantryItem;
  console.log(meal);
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

  const optionTextField = {
    label: "Select Option",
    labelOnTop: true,
    labelClassName: "text-xs text-textColorGray500 mb-2",
  };

  const sidesTextField = {
    label: "Sides",
    labelOnTop: true,
    labelClassName: "text-xs text-textColorGray500 mb-2",
  };

  const ingredientTextField = {
    label: "Would you like to remove any ingredient?",
    labelOnTop: true,
    labelClassName: "text-xs text-textColorGray500 mb-2",
  };

  const optionList = [
    {
      name: "Mashed Irish Potatoes with Grilled Chicken",
      value: "Mashed Irish Potatoes with Grilled Chicken",
    },
    {
      name: "Fried Irish Potato Cubes with Beef Stir-fry",
      value: "Fried Irish Potato Cubes with Beef Stir-fry",
    },
    {
      name: "Irish Potato Porridge with Smoked Fish",
      value: "Irish Potato Porridge with Smoked Fish",
    },
    {
      name: "Roasted Irish Potatoes with Lamb Chops",
      value: "Roasted Irish Potatoes with Lamb Chops",
    },
    {
      name: "Creamy Irish Potato & Vegetable Stew with Turkey",
      value: "Creamy Irish Potato & Vegetable Stew with Turkey",
    },
  ];

  const sideList = [
    {
      name: "Steamed Vegetables",
      value: "Steamed Vegetables",
    },
    {
      name: "Coleslaw",
      value: "Coleslaw",
    },
    {
      name: "Plantain (Fried or Baked)",
      value: "Plantain (Fried or Baked)",
    },
    {
      name: "Garlic Bread",
      value: "Garlic Bread",
    },
    {
      name: "Garden Salad",
      value: "Garden Salad",
    },
    {
      name: "Grilled Corn on the Cob",
      value: "Grilled Corn on the Cob",
    },
  ];

  const ingredientList = [
    {
      name: "Onions",
      value: "Onions",
    },
    {
      name: "Garlic",
      value: "Garlic",
    },
    {
      name: "Salt",
      value: "Salt",
    },
    {
      name: "Pepper",
      value: "Pepper",
    },
    {
      name: "Chili or Spicy Ingredients",
      value: "Chili or Spicy Ingredients",
    },
    {
      name: "Tomatoes",
      value: "Tomatoes",
    },
  ];

  return (
    <>
      <Card
        className={`rounded-2xl relative text-white ${
          styles.bg_IMG
        } ${containerClassName} ${
          !meal?.isActive && "opacity-60 cursor-not-allowed"
        }`}
        sx={{
          width: 266,
          height: 430,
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
          <Box className=" absolute bottom-3">
            <Box className="relative flex flex-col gap-y-2">
              <Box className="flex flex-col gap-y-2">
                <Typography className="font-semibold">{meal?.name}</Typography>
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
                <Typography className="block font-medium text-xs text-textInitialGrey w-[73%] my-2">
                  Irish potatoes sauteed with seasoned minced gizzard, onions
                  and fresh herbs.
                </Typography>
              </Box>
              <Box className="flex flex-row items-center justify-between w-[73%]">
                <Typography className="flex flex-row gap-x-2 text-xs text-otpBorder">
                  <ClockIcon />
                  Prep time: 20-30 mins
                </Typography>
                <Typography className="flex flex-row gap-x-2 text-xs text-otpBorder">
                  <StarIcon />
                  4.5
                </Typography>
              </Box>
              {meal?.isActive && (
                <CardActionArea
                  className="absolute left-[80%] top-11 rounded-full"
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
        <Box className={`${styles.Linear_gradient_card} h-full w-full`} />
      </Card>
      <PFModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
        className="rounded-2xl w-[690px]"
      >
        <Box className="flex flex-row justify-between">
          <Box className="flex flex-col gap-y-2 basis-[45%]">
            <Typography className="text-xl font-semibold font-cormorant mb-2">
              {selectedMeal?.name}
            </Typography>
            <Image
              src={meal?.imageUrl || Product}
              alt="qty-image"
              className="flex-1 rounded-lg object-cover"
              width={260}
              height={160}
            />
            <Box className="mb-1 flex flex-row gap-x-6 text-textColorGray500">
              <Typography className="text-xs">Vegetarian Meal</Typography>
              <Typography className="text-xs">45 mins</Typography>
            </Box>
            <CashViewer
              amount={meal?.price || 0}
              valueClassName="text-textColorGray500 font-semibold"
              symbolClassName="text-textColorGray500 font-semibold"
            />
          </Box>

          <Box className="flex flex-col gap-y-6 basis-[55%]">
            <Box className="w-full flex justify-end">
              <CancelIcon
                onClick={() => {
                  setIsOpen(false);
                }}
              />
            </Box>
            <PFDropdown
              textFieldProps={optionTextField}
              isForm
              options={optionList}
              itemTextClassName="text-xs text-textColorGray500"
            />
            <Box className="flex flex-row gap-x-2 items-end">
              <Box className="basis-[80%]">
                <PFDropdown
                  textFieldProps={sidesTextField}
                  isForm
                  options={sideList}
                  endIcon={
                    <Box className="w-8 h-8 border border-solid border-text-textColorGray500 rounded-full flex items-center justify-center">
                      <PlusIcon />
                    </Box>
                  }
                  itemTextClassName="text-xs text-textColorGray500"
                />
              </Box>
              <Box className="basis-[20%]">
                <PFTextField
                  endIcon={
                    <Typography className="text-xs text-textColorGray900">
                      Qty
                    </Typography>
                  }
                  onChange={(e: any) => {
                    const value = Math.max(
                      1,
                      parseInt(e.target.value || "", 10)
                    );
                    setValue(value);
                  }}
                />
              </Box>
            </Box>
            <PFDropdown
              textFieldProps={ingredientTextField}
              isMultipleSelect
              isForm
              options={ingredientList}
              itemTextClassName="text-xs text-textColorGray500"
              endIcon={
                <Box className="w-8 h-8 border border-solid border-text-textColorGray500 rounded-full flex items-center justify-center">
                  <MinusIcon />
                </Box>
              }
            />
            <Box>
              <Typography className="text-textColorGray500 font-medium">
                Note Allergy
              </Typography>
              <Typography className="text-textColorGray500 text-xs">
                Allergens detailed description Allergens detailed
                descriptionAllergens detailed description
              </Typography>
            </Box>
            <Box className="flex flex-row gap-x-2">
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
            </Box>
          </Box>
        </Box>
      </PFModal>
    </>
  );
};
