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
import CloseIcon from "@mui/icons-material/Close";
import { CashViewer } from "../CashViewer";
import { PFModal } from "../PFModal";
import Halal from "@/assets/svg/waiterlogo.svg";
import VegetarianIcon from "@/assets/svg/vegetarian.svg";
import SugarFreeIcon from "@/assets/svg/sugar-free.svg";
import SpicyIcon from "@/assets/svg/pepper.svg";
import VeganIcon from "@/assets/svg/vegan.svg";
import ClockIcon from "@/assets/svg/clock.svg";
import ChefHeartIcon from "@/assets/svg/chef-hat.svg";
import StarIcon from "@/assets/svg/star.svg";
import Product from "@/assets/image/qtyImage.jpg";
import ChefImage from "@/assets/svg/chef-hat.svg";
import Image from "next/image";
import { addToCheckout } from "@/service/order.service";
import { useToast } from "@/utils/useToast";
import { PFDropdown } from "../PFDropdown";
import { formatAmount } from "@/utils/formatAmount";
import {
  ingredientList,
  ingredientTextField,
  optionList,
  optionTextField,
  sideList,
  sidesTextField,
  tags,
} from "./pfMealCard.constant";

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
      isHalal?: boolean;
    };
  }) => React.ReactNode;
  onClick?: () => void;
  sx?: any;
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
    isHalal: meal?.isHalal || false,
  };

  const renderTags: (isCustomLayout?: boolean) => React.ReactNode = (
    isCustomLayout: boolean = false
  ) => {
    const tags = [];

    console.log("Meal properties for tags:", {
      isDiabetesSugarFree: meal?.isDiabetesSugarFree,
      isVegan: meal?.isVegan,
      isVegetarian: meal?.isVegetarian,
      isSpicy: meal?.isSpicy,
    });

    if (!meal?.isHalal) {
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

    if (!meal?.isDiabetesSugarFree) {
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

    if (!meal?.isVegan) {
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

    if (!meal?.isVegetarian) {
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

    if (!meal?.isSpicy) {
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
      console.log("No tags rendered for meal:", meal);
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

  // Modal Content for Desktop
  const DesktopModalContent = () => (
    <Box className="flex flex-row gap-x-6">
      {/* Left Section - Image and Description */}
      <Box className="flex flex-col gap-y-4 basis-[45%] w-full">
        <Box className="w-[350px] h-[250px] overflow-hidden rounded-lg">
          <Image
            src={meal?.imageUrl || Product}
            alt="meal-image"
            className="w-full h-full object-cover rounded-lg"
            width={350}
            height={250}
          />
        </Box>
        <Box className="flex justify-between items-center w-full flex-row text-textColorGray500">
          <Typography className="text-xs rounded-full py-1">
            Local Dish
          </Typography>
          <Typography className="text-xs text-textColorGray500">
            45 mins
          </Typography>
        </Box>

        <Typography className="text-2xl font-bold text-textColor !font-cormorant">
          {meal?.name}
        </Typography>
        <Typography className="text-sm text-textColorGray600">
          {meal?.description ||
            "A delightful mix of Nigerian spices and flavors, served with a side of grilled chicken and vegetables."}
        </Typography>
        <Box className="flex flex-wrap gap-2">
          {tags.slice(0, 2).map((tag, index: number) => (
            <Typography
              key={index}
              className={`text-xs ${tag.bgColor} ${tag.textColor} rounded-full px-3 py-1 w-fit`}
            >
              {tag.name}
            </Typography>
          ))}
          {tags.length > 2 && (
            <Typography className="text-xs bg-gray-50 text-textColorGray600 rounded-full px-3 py-1 w-fit">
              +{tags.length - 2} more
            </Typography>
          )}
        </Box>
      </Box>

      {/* Right Section - Options and Checkout */}
      <Box className="flex flex-col gap-y-6 basis-[55%]">
        <Box className="w-full flex justify-end">
          <CloseIcon
            onClick={() => setIsOpen(false)}
            className="text-textColorGray500 cursor-pointer"
          />
        </Box>

        <Box className="flex flex-row gap-x-4 items-center">
          {/* Select Option */}
          <Box className="flex-1">
            <Typography className="text-xs text-textColorGray500 mb-1">
              Select Option
            </Typography>
            <PFDropdown
              textFieldProps={{
                label: "Choose an option",
                labelOnTop: false,
                className: "border border-gray-300 rounded-md text-sm",
              }}
              isForm
              options={[]}
              itemTextClassName="text-sm text-textColorGray600"
              itemClassName="bg-white !py-2"
              dialogWidth={300}
            />
          </Box>

          {/* Quantity */}
          <Box>
            <Typography className="text-xs text-textColorGray500 mb-1">
              Quantity
            </Typography>
            <Box className="flex items-center gap-x-2">
              <Typography className="w-16 h-8 flex items-center justify-center border border-gray-300 rounded-md text-sm text-textColorGray600">
                {value}
              </Typography>
              <button
                onClick={() => setValue(Math.max(1, value - 1))}
                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md text-textColorGray600 text-lg"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <button
                onClick={() => setValue(value + 1)}
                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md text-textColorGray600 text-lg"
                aria-label="Increase quantity"
              >
                +
              </button>
            </Box>
          </Box>
        </Box>

        {/* Select Side */}
        <Box>
          <Typography className="text-xs text-textColorGray500 mb-1">
            Select Side
          </Typography>
          <PFDropdown
            textFieldProps={{
              label: "Choose side",
              labelOnTop: false,
              className: "border border-gray-300 rounded-md text-sm",
            }}
            isForm
            options={[]}
            itemTextClassName="text-sm text-textColorGray600"
            itemClassName="bg-white !py-2"
          />
        </Box>

        {/* Remove Ingredients */}
        <Box>
          <Typography className="text-xs text-textColorGray500 mb-1">
            {ingredientTextField?.label}
          </Typography>
          <PFDropdown
            textFieldProps={{
              label: "Choose ingredients",
              labelOnTop: false,
              className: "border border-gray-300 rounded-md text-sm",
            }}
            isMultipleSelect
            isForm
            options={[]}
            itemTextClassName="text-sm text-textColorGray600"
            itemClassName="bg-white !py-2"
          />
        </Box>

        {/* Note Allergy */}
        <Box className="w-full mt-16 text-textColorGray500">
          <Typography className="text-xs mb-1">Note Allergy</Typography>
          <Typography className="text-xs">
            Lorem ipsum dolor sit amet consectetur, Egestas donec morbi sed quis
            cursus habitasse nibh. Mi cursus ultricies dolor sit vitae id
            tincidunt nunc. Rhoncus arcu venenatis velit.
          </Typography>
        </Box>

        {/* Add to Checkout Button */}
        <Box>
          <button
            className="w-full font-medium text-sm text-white bg-orange rounded-full py-2 px-4"
            onClick={handleAddToCheckout}
            aria-label="Add to checkout"
          >
            {isLoading ? (
              <CircularProgress className="text-white" size={24} />
            ) : (
              `Add to Checkout - ₦${formatAmount(meal?.price)}`
            )}
          </button>
        </Box>
      </Box>
    </Box>
  );

  // Modal Content for Mobile
  const MobileModalContent = () => (
    <Box className="flex flex-col w-full">
      {/* Image Section */}
      <Box className="w-full h-[200px] overflow-hidden">
        <Image
          src={meal?.imageUrl || Product}
          alt="meal-image"
          className="w-full h-full object-cover"
          width={400}
          height={200}
        />
      </Box>

      {/* Content Section */}
      <Box className="p-4 flex flex-col gap-y-4">
        {/* Header: Local Dish and Time */}
        <Box className="flex justify-between items-center w-full text-textColorGray500">
          <Typography className="text-xs font-semibold text-[#6B46C1]">
            Pasta
          </Typography>
          <Typography className="text-xs text-textColorGray500">
            45 mins
          </Typography>
        </Box>

        {/* Title and Description */}
        <Typography className="text-xl font-bold text-textColor !font-cormorant">
          {meal?.name || "Minced Irish Potatoes with gizzard"}
        </Typography>
        <Typography className="text-sm text-textColorGray600">
          {meal?.description ||
            "A delightful vegetarian dish featuring minced Irish potatoes, seasoned to perfection and served with a medley of fresh herbs."}
        </Typography>

        {/* Tags */}
        <Box className="flex flex-wrap gap-2">
          {tags.slice(0, 2).map((tag, index) => (
            <Typography
              key={index}
              className={`text-xs ${tag.bgColor || "bg-purple-100"} ${
                tag.textColor || "text-purple-700"
              } rounded-full px-3 py-1 w-fit`}
            >
              {tag.name}
            </Typography>
          ))}
          {tags.length > 2 && (
            <Typography className="text-xs bg-orange-100 text-orange-700 rounded-full px-3 py-1 w-fit">
              +{tags.length - 2} more
            </Typography>
          )}
        </Box>

        {/* Select Option */}
        <Box className="w-full">
          <Typography className="text-xs text-textColorGray500 mb-1">
            Select Option
          </Typography>
          <PFDropdown
            textFieldProps={{
              label: "Choose an option",
              labelOnTop: false,
              className: "border border-gray-300 rounded-md text-sm w-full",
            }}
            isForm
            options={[]}
            itemTextClassName="text-sm text-textColorGray600"
            itemClassName="bg-white !py-2"
            dialogWidth={100}
          />
        </Box>

        {/* Quantity */}
        <Box>
          <Typography className="text-xs text-textColorGray500 mb-1">
            Quantity
          </Typography>
          <Box className="flex items-center gap-x-2">
            <Typography className="w-16 h-8 flex items-center justify-center border border-gray-300 rounded-md text-sm text-textColorGray600">
              {value}
            </Typography>
            <button
              onClick={() => setValue(Math.max(1, value - 1))}
              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md text-textColorGray600 text-lg"
              aria-label="Decrease quantity"
            >
              -
            </button>
            <button
              onClick={() => setValue(value + 1)}
              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md text-textColorGray600 text-lg"
              aria-label="Increase quantity"
            >
              +
            </button>
          </Box>
        </Box>

        {/* Select Side */}
        <Box>
          <Typography className="text-xs text-textColorGray500 mb-1">
            Select Side
          </Typography>
          <PFDropdown
            textFieldProps={{
              label: "Choose side",
              labelOnTop: false,
              className: "border border-gray-300 rounded-md text-sm",
            }}
            isForm
            options={[]}
            itemTextClassName="text-sm text-textColorGray600"
            itemClassName="bg-white !py-2"
          />
        </Box>

        {/* Remove Ingredients */}
        <Box>
          <Typography className="text-xs text-textColorGray500 mb-1">
            {ingredientTextField?.label}
          </Typography>
          <PFDropdown
            textFieldProps={{
              label: "Choose ingredients",
              labelOnTop: false,
              className: "border border-gray-300 rounded-md text-sm",
            }}
            isMultipleSelect
            isForm
            options={[]}
            itemTextClassName="text-sm text-textColorGray600"
            itemClassName="bg-white !py-2"
          />
        </Box>

        {/* Note Allergy */}
        {/*<Box className="w-full mt-16 text-textColorGray500">
          <Typography className="text-xs mb-1">Note Allergy</Typography>
          <Typography className="text-xs">
            Lorem ipsum dolor sit amet consectetur, Egestas donec morbi sed quis
            cursus habitasse nibh. Mi cursus ultricies dolor sit vitae id
            tincidunt nunc. Rhoncus arcu venenatis velit.
          </Typography>
        </Box>*/}

        {/* Add to Checkout Button */}
        <Box className="mt-4">
          <button
            className="w-full font-medium text-sm text-white bg-orange rounded-full py-2 px-4"
            onClick={handleAddToCheckout}
            aria-label="Add to checkout"
          >
            {isLoading ? (
              <CircularProgress className="text-white" size={24} />
            ) : (
              `Add to Checkout - ₦${formatAmount(meal?.price)}`
            )}
          </button>
        </Box>
      </Box>
    </Box>
  );

  return (
    <>
      <Card
        className={`rounded-2xl relative ${
          children ? "" : "text-white "
        } ${containerClassName} ${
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
          openModal();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal();
          }
        }}
      >
        {children ? (
          children({ openModal, renderTags, mealData })
        ) : (
          <Box className="">
            <CardContent className="flex flex-col p-3">
              <Box className="relative w-full h-[170px] rounded-lg overflow-hidden">
                <Image
                  src={meal?.imageUrl || "../../assets/image/pf-default.jpg"}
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
                <Typography className="font-bold text-textColor text-[16px] leading-[22px]">
                  {meal?.name || "Spicy Jollof Bliss Mix"}
                </Typography>

                <Typography className="text-textColor font-light text-[12px] leading-[16px]">
                  {meal?.description ||
                    "A flavorful Nigerian rice dish, perfectly cooked with spices, served with marinated chicken and crispy vegetables."}
                </Typography>

                <Box className="flex flex-wrap gap-2 my-1">{renderTags()}</Box>
                <Box className="flex gap-x-1 items-start justify-start text-textOrange500">
                  <ChefImage className="h-4 w-4" theme="primary" />
                  <Typography className="text-[12px]">
                    {meal?.vendor || "Festive Flavors Catering"}
                  </Typography>
                </Box>

                {/* Footer Actions */}
                <Box className="relative flex items-center text-textColor justify-between mt-2">
                  <Typography className="flex items-center gap-x-1 text-[12px] leading-[16px]">
                    <ClockIcon
                      className="h-4 w-4 flex-shrink-0"
                      theme="primary"
                    />
                    <span>Prep time: 20-30 mins</span>
                    <Typography className="flex items-center gap-x-1 text-[12px]">
                      <StarIcon className="h-4 w-4" theme="primary" />
                      <span>4.5</span>
                    </Typography>
                  </Typography>

                  <Box className="absolute right-0 bottom-3 flex items-center gap-x-2">
                    {meal?.isActive && (
                      <CardActionArea
                        onClick={(e: React.MouseEvent) => {
                          e.stopPropagation();
                          openModal();
                        }}
                        className="bg-orange rounded-full h-12 w-12 flex items-center justify-center"
                        aria-label="Open meal details"
                      >
                        <AddIcon className="text-white h-6 w-6" />
                      </CardActionArea>
                    )}
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Box>
        )}
      </Card>

      {/* Unified Modal with Responsive Content */}
      <PFModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="w-full max-w-[900px] bg-white shadow-lg sm:rounded-2xl sm:p-6 rounded-t-2xl p-0"
      >
        {/* Desktop Layout (visible on screens >768px) */}
        <Box className="block sm:hidden">
          <DesktopModalContent />
        </Box>

        {/* Mobile Layout (visible on screens ≤768px) */}
        <Box className="hidden sm:block">
          <MobileModalContent />
        </Box>
      </PFModal>
    </>
  );
};

export default PFMealDetailsCard;
