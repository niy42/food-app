/* eslint-disable @typescript-eslint/no-unused-vars */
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
import VegetarianIcon from "@/assets/svg/vegetarian.svg";
import SugarFreeIcon from "@/assets/svg/sugar-free.svg";
import SpicyIcon from "@/assets/svg/pepper.svg";
import VeganIcon from "@/assets/svg/vegan.svg";
import ClockIcon from "@/assets/svg/clock.svg";
import ChefHeartIcon from "@/assets/svg/chef-hat.svg";
import StarIcon from "@/assets/svg/star.svg";
import Product from "@/assets/image/qtyImage.jpg";
import Image from "next/image";
import { addToCheckout } from "@/service/order.service";
import { useToast } from "@/utils/useToast";
import { PFDropdown } from "../PFDropdown";
import { PFTextArea } from "../PFTextArea/pfTextArea";
import { formatAmount } from "@/utils/formatAmount";

export interface PFMealDetailsCardProps {
  containerClassName?: string;
  data?: any;
  setUserTabCheckout: Dispatch<any>;
  children?: (props: {
    openModal: () => void;
    renderTags: (isCustomLayout?: boolean) => React.ReactNode;
    mealData: {
      name: string;
      description: string;
      price: number;
      imageUrl: string;
      vendor: string;
      isActive: boolean;
      isDiabetesSugarFree?: boolean;
      isVegan?: boolean;
      isVegetarian?: boolean;
      isSpicy?: boolean;
    };
  }) => React.ReactNode; // Custom children to render inside the card
  sx?: any; // Allow custom sx styles to override defaults
}

export const PFMealDetailsCard: FC<PFMealDetailsCardProps> = ({
  containerClassName,
  data,
  setUserTabCheckout,
  children,
  sx,
}) => {
  const meal = data?.pantryItem;
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [value, setValue] = useState(1);
  const [allegeNote, setAllegeNote] = useState("");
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

  const renderTags = (isCustomLayout: boolean = false) => {
    const tags = [];

    // Debug log to inspect meal properties
    console.log("Meal properties for tags:", {
      isDiabetesSugarFree: meal?.isDiabetesSugarFree,
      isVegan: meal?.isVegan,
      isVegetarian: meal?.isVegetarian,
      isSpicy: meal?.isSpicy,
    });

    // Diabetes/Sugar-free tag
    if (meal?.isDiabetesSugarFree) {
      tags.push(
        <Typography
          key="diabetes-sugar-free"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-red-500"
              : "bg-textInitialGrey text-textColorGray500"
          }`}
        >
          <SugarFreeIcon className="h-3.5 w-3.5" />
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}>
            Diabetes/Sugar-free
          </span>
        </Typography>
      );
    }

    // Vegan tag
    if (meal?.isVegan) {
      tags.push(
        <Typography
          key="vegan"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-green-600"
              : "bg-textInitialGrey text-textColorGray500"
          }`}
        >
          <VeganIcon className="h-3.5 w-3.5" />
          Vegan
        </Typography>
      );
    }

    // Vegetarian tag
    if (meal?.isVegetarian) {
      tags.push(
        <Typography
          key="vegetarian"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-green-600"
              : "bg-textInitialGrey text-textColorGray500"
          }`}
        >
          <VegetarianIcon className="h-3.5 w-3.5" />
          Vegetarian
        </Typography>
      );
    }

    // Spicy tag
    if (meal?.isSpicy) {
      tags.push(
        <Typography
          key="spicy"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-orange-500"
              : "bg-textInitialGrey text-textColorGray500"
          }`}
        >
          <SpicyIcon className="h-3.5 w-3.5" />
          Spicy
        </Typography>
      );
    }

    // Fallback for debugging
    if (tags.length === 0) {
      console.log("No tags rendered for meal:", meal);
      return (
        <Box className="flex flex-row gap-x-2 flex-wrap">
          <Typography className="text-xs text-gray-500">
            No dietary tags available
          </Typography>
        </Box>
      );
    }

    return <Box className="flex flex-row gap-x-2 flex-wrap">{tags}</Box>;
  };

  // Meal data to pass to children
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

  // Conditionally render children or default layout
  return (
    <>
      <Card
        className={`rounded-2xl relative ${
          children ? "" : "text-white " + styles.bg_IMG // Apply bg_IMG only for default layout
        } ${containerClassName} ${
          !meal?.isActive && "opacity-60 cursor-not-allowed overflow-hidden"
        }`}
        sx={{
          width: "100%",
          maxWidth: 266,
          height: 430,
          backgroundImage: children
            ? "none"
            : `url(${
                encodeURI(meal?.imageUrl) || "../../assets/image/pf-default.jpg"
              })`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          ...sx, // Allow custom sx styles to override
        }}
      >
        {children ? (
          // Render custom children if provided
          children({ openModal, renderTags, mealData })
        ) : (
          // Default layout
          <>
            <CardContent className="flex flex-col justify-between absolute h-full w-full p-3">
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
              <Box className="">
                <Box className="relative flex items-end justify-between">
                  <Box className="relative flex flex-col gap-y-2 flex-1">
                    <Box className="flex flex-col gap-y-2">
                      <Typography className="font-semibold">
                        {meal?.name}
                      </Typography>
                      {renderTags()} {/* Render tags in default layout */}
                      <Box className="flex flex-row gap-x-2"></Box>
                      <Typography className="block font-medium text-xs text-textInitialGrey w-full sm:w-[73%] my-2">
                        {meal?.description || ""}
                      </Typography>
                    </Box>
                    <Box className="flex items-center justify-between w-full sm:w-[73%]">
                      <Typography className="flex items-start gap-x-2 text-xs text-otpBorder flex-wrap">
                        <ClockIcon className="flex-shrink-0" />
                        <span className="whitespace-normal break-words">
                          Prep time: 20-30 mins
                        </span>
                      </Typography>
                    </Box>
                  </Box>

                  <Box className="flex flex-col space-y-1 items-center absolute -bottom-2 md:bottom-0 right-0 pb-1 md:pb-0">
                    {meal?.isActive && (
                      <CardActionArea
                        onClick={() => openModal()}
                        className="bg-orange rounded-full h-5 w-5 md:h-7 md:w-7 flex relative -right-3 md:right-0 items-center justify-center p-1"
                      >
                        <AddIcon className="text-white h-3 w-3 md:h-5 md:w-5" />
                      </CardActionArea>
                    )}
                    <Typography className="flex flex-row items-center gap-x-1 sm:gap-x-2 text-xs sm:text-sm text-otpBorder mt-2 sm:mt-4">
                      <StarIcon className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span>4.5</span>
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </CardContent>
            <Box className={`${styles.Linear_gradient_card} h-full w-full`} />
          </>
        )}
      </Card>
      <PFModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="rounded-2xl w-full p-4 max-w-[690px]"
      >
        <Box className="flex flex-row justify-between">
          <Box className="flex flex-col gap-y-2 basis-[45%]">
            <Image
              src={meal?.imageUrl || Product}
              alt="qty-image"
              className="rounded-lg object-cover h-[300px]"
              width={260}
              height={160}
            />
            <Box className="mb-1 flex flex-row gap-x-6 text-textColorGray500 justify-between pr-10">
              <Typography className="text-xs">Vegetarian Meal</Typography>
              <Typography className="text-xs">45 mins</Typography>
            </Box>

            <Typography className="text-textColorGray500 font-semibold mt-6">
              {meal?.name}
            </Typography>
            <Typography>{meal?.description}</Typography>
          </Box>

          <Box className="flex flex-col gap-y-6 basis-[55%]">
            <Box className="w-full flex justify-end">
              <CancelIcon onClick={() => setIsOpen(false)} />
            </Box>

            <Box className="flex flex-row gap-x-2 items-end">
              <PFDropdown
                textFieldProps={optionTextField}
                isForm
                options={[]}
                itemTextClassName="text-xs text-textColorGray500"
                itemClassName="bg-[#F2F4F7] !py-2"
                dialogWidth={300}
              />
              <Box className="basis-[170px]">
                <PFDropdown
                  textFieldProps={{
                    label: "Quantity",
                    labelOnTop: true,
                  }}
                  isForm
                  value={value}
                  options={[0, 1, 2, 3, 4, 5, 6]}
                  onSelect={(event) => setValue(event)}
                  itemTextClassName="text-xs text-textColorGray500"
                  itemClassName="bg-[#F2F4F7] !py-2"
                />
              </Box>
            </Box>

            <Box>
              <PFDropdown
                textFieldProps={sidesTextField}
                isForm
                options={[]}
                itemTextClassName="text-xs text-textColorGray500"
                itemClassName="bg-[#F2F4F7] !py-2"
              />
            </Box>

            <PFDropdown
              textFieldProps={ingredientTextField}
              isMultipleSelect
              isForm
              options={[]}
              itemTextClassName="text-xs text-textColorGray500"
              itemClassName="bg-[#F2F4F7] !py-2"
            />
            <Box>
              <Typography className="text-textColorGray500 font-medium">
                Note Allergy
              </Typography>

              <Box className="mt-2">
                <PFTextArea
                  value={allegeNote}
                  onChange={(e) => setAllegeNote(e.target.value)}
                  className="!font-light !text-sm !bg-transparent"
                  minRows={3}
                />
              </Box>
            </Box>
            <Box className="flex flex-row gap-x-2 mt-5">
              <button
                className="flex-1 font-semibold text-xs text-white bg-orange rounded-full py-[12px] px-3"
                onClick={handleAddToCheckout}
              >
                {isLoading ? (
                  <CircularProgress className="text-white" size={24} />
                ) : (
                  `Add to checkout ₦${formatAmount(meal?.price)}`
                )}
              </button>
            </Box>
          </Box>
        </Box>
      </PFModal>
    </>
  );
};
