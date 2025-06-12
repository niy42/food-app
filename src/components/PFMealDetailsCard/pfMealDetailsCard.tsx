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
//import styles from "./pfMediaDetailsCard.module.css";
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
import KosherIcon from "@/assets/svg/vegan.svg";
import PescatarianIcon from "@/assets/svg/vegetarian.svg";
import LactoseFreeIcon from "@/assets/svg/sugar-free.svg";
import StarIcon from "@/assets/svg/star.svg";
import Product from "@/assets/image/qtyImage.jpg";
import ChefImage from "@/assets/svg/chef-hat.svg";
import DiabeticIcon from "@/assets/svg/sugar-free.svg";
import GlutenFreeIcon from "@/assets/svg/waiterlogo.svg";
import Image, { StaticImageData } from "next/image";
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
  PantryData,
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
  console.log("Data from pantry", data);
  const meal = data?.pantryItem ?? data;
  console.log("Type of meal: ", typeof meal);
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
    if (typeof meal?.id === "undefined" || null) return;

    setIsLoading(true);
    const reqData = {
      pantryItemId: meal?.id,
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
    description: meal?.description || "",
    price: meal?.price || 0,
    imageUrl:
      typeof meal?.imageUrl === "string"
        ? meal?.imageUrl
        : (Product as StaticImageData).src || "",
    vendor: meal?.business?.name || "",
    isActive: meal?.isActive || false,
    isDiabetesSugarFree: meal?.isSugarFree || false,
    isVegan: meal?.isVegan || false,
    isVegetarian: meal?.isVegetarian || false,
    isSpicy: meal?.isSpicy || false,
    isHalal: meal?.isHalal || false,
  };

  const renderStars = (rating: number | null) => {
    if (rating == null) return <span>{""}</span>;
    const maxStars = 5;
    const fullStars = Math.min(maxStars, Math.floor(rating));
    const halfStar = rating % 1 >= 0.5;
    return (
      <Box className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <StarIcon key={i} className="h-4 w-4" theme="primary" />
        ))}
        {halfStar && <StarIcon className="h-4 w-4" theme="half" />}
        <span className="ml-1">{rating.toFixed(1)}</span>
      </Box>
    );
  };

  const renderTags: (isCustomLayout?: boolean) => React.ReactNode = (
    isCustomLayout: boolean = false
  ) => {
    const tags = [];

    if (meal?.isHalal) {
      tags.push(
        <Typography
          key="halal"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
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

    if (meal?.isSugarFree) {
      tags.push(
        <Typography
          key="sugar-free"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-red-500"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <SugarFreeIcon className="h-3.5 w-3.5" theme="primary" />
          <span style={{ fontWeight: 300 }}>Sugar-Free</span>
        </Typography>
      );
    }

    if (meal?.isVegan) {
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

    if (meal?.isVegetarian) {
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

    if (meal?.isSpicy) {
      tags.push(
        <Typography
          key="spicy"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-orange-600"
              : "bg-textInitialGrey text-textColorGray500"
          }`}
        >
          <SpicyIcon className="h-3.5 w-3.5" theme="primary" />
          Spicy
        </Typography>
      );
    }

    if (meal?.isDiabetic) {
      tags.push(
        <Typography
          key="diabetic"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-blue-600"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <DiabeticIcon className="h-3.5 w-3.5" theme="primary" />{" "}
          <span style={{ fontWeight: 300 }}>Diabetic-Friendly</span>
        </Typography>
      );
    }

    if (meal?.isGlutenIntolerantOrSensitive) {
      tags.push(
        <Typography
          key="gluten-free"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-blue-600"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <GlutenFreeIcon className="h-3.5 w-3.5" theme="primary" />{" "}
          <span style={{ fontWeight: 300 }}>Gluten-Free</span>
        </Typography>
      );
    }

    if (meal?.isKosher) {
      tags.push(
        <Typography
          key="kosher"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-red-500"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <KosherIcon className="h-3.5 w-3.5" theme="primary" />{" "}
          <span style={{ fontWeight: 300 }}>Kosher</span>
        </Typography>
      );
    }

    if (meal?.isLactoseIntolerant) {
      tags.push(
        <Typography
          key="lactose-free"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-blue-600"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <LactoseFreeIcon className="h-3.5 w-3.5" theme="primary" />{" "}
          <span style={{ fontWeight: 300 }}>Lactose-Free</span>
        </Typography>
      );
    }

    if (meal?.isPescatarian) {
      tags.push(
        <Typography
          key="pescatarian"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-green-600"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <PescatarianIcon className="h-3.5 w-3.5" theme="primary" />{" "}
          <span style={{ fontWeight: 300 }}>Pescatarian</span>
        </Typography>
      );
    }

    return tags.length > 0 ? (
      <Box className="flex flex-row gap-x-2 flex-wrap">{tags}</Box>
    ) : (
      <Box className="flex flex-row gap-x-2 flex-wrap">
        <Typography className="text-xs text-textColor">{""}</Typography>
      </Box>
    );
  };

  // Modal Content for Desktop
  const DesktopModalContent = () => (
    <Box className="flex flex-row px-4 py-3 gap-x-6 w-[937px] h-[598px]">
      {/* Left Section - Image and Description */}
      <Box className="flex flex-col gap-y-4 basis-[45%] w-[366px] h-[534px]">
        <Box className="w-[366px] h-[250px] overflow-hidden rounded-lg">
          <Image
            src={meal?.imageUrl || Product}
            alt={meal?.name || "Meal Image"}
            className="w-full h-full object-cover rounded-lg"
            width={366}
            height={289}
          />
        </Box>
        <Box className="flex justify-between items-center w-full flex-row text-textColorGray500">
          <Typography className="text-xs rounded-full py-1">
            {meal?.category || ""}
          </Typography>
          {/*<Typography className="text-xs text-textColorGray500">
            {meal?.preparation_time || ""} mins
          </Typography>*/}
        </Box>

        <Typography className="text-2xl font-bold text-textColor !font-cormorant">
          {meal?.name || ""}
        </Typography>
        <Typography className="text-sm text-textColorGray600">
          {meal?.description || ""}
        </Typography>
        <Box className="flex flex-wrap gap-2">
          {(meal?.tags ?? []).length === 0 ? (
            <Typography className="text-xs bg-gray-100 text-gray-600 rounded-full px-3 py-1 w-fit">
              {""}
            </Typography>
          ) : (
            <>
              {(meal?.tags ?? []).slice(0, 2).map((tag: any, index: number) => (
                <Typography
                  key={index}
                  className={`text-xs ${tag.bgColor} ${tag.textColor} rounded-full px-3 py-1 w-fit`}
                >
                  {tag.name || ""}
                </Typography>
              ))}
              {(meal?.tags?.length ?? 0) > 2 && (
                <Typography className="text-xs bg-gray-50 text-textColorGray600 rounded-full px-3 py-1 w-fit">
                  +{(meal?.tags ?? []).length - 2} more
                </Typography>
              )}
            </>
          )}
        </Box>
      </Box>

      {/* Right Section - Options and Checkout */}
      <Box className="flex flex-col gap-y-6 basis-[45%] w-[459px] h-[534px]">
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
                label: optionTextField?.label || "Choose an option",
                placeholder: optionTextField?.placeholder || "Choose an option",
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
                onClick={() => setValue(Math.min(3, value + 1))}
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
          {meal?.sides.length > 0 && (
            <>
              <Typography className="text-xs text-textColorGray500 mb-1">
                {sidesTextField?.label || "Choose side"}
              </Typography>
              <PFDropdown
                textFieldProps={{
                  label: sidesTextField?.label || "Choose side",
                  placeholder: sidesTextField?.placeholder || "Choose side",
                  labelOnTop: false,
                  className: "border border-gray-300 rounded-md text-sm",
                }}
                isForm
                options={meal?.sides ?? []}
                itemTextClassName="text-sm text-textColorGray600"
                itemClassName="bg-white !py-2"
              />
            </>
          )}
        </Box>

        {/* Remove Ingredients */}
        <Box>
          {meal?.optionalIngredients.length > 0 && (
            <>
              <Typography className="text-xs text-textColorGray500 mb-1">
                {ingredientTextField?.label || "Choose ingredients"}
              </Typography>
              <PFDropdown
                textFieldProps={{
                  label: ingredientTextField?.label || "Choose ingredients",
                  placeholder:
                    ingredientTextField?.placeholder || "Choose ingredients",
                  labelOnTop: false,
                  className: "border border-gray-300 rounded-md text-sm",
                }}
                isMultipleSelect
                isForm
                options={
                  meal?.optionalIngredients.map((ingredient: any) => ({
                    value: ingredient.id,
                    name: ingredient.name,
                  })) ?? []
                }
                itemTextClassName="text-sm text-textColorGray600"
                itemClassName="bg-white !py-2"
              />
            </>
          )}
        </Box>

        {/* Note Allergy */}
        <Box className="w-full mt-44 text-textColorGray500">
          {/*<Typography className="text-xs mb-1">Note Allergy</Typography>*/}
          <Typography className="text-xs">
            {meal?.allergy_note || ""}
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
              `Add to Checkout - ₦${formatAmount(meal?.price * value || 0)}`
            )}
          </button>
        </Box>
      </Box>
    </Box>
  );

  // Modal Content for Mobile
  const MobileModalContent = () => (
    <Box className="flex flex-col w-full rounded-lg overflow-y-auto pt-6">
      {/* Image Section */}
      <Box className="w-full h-[200px] overflow-hidden">
        <Image
          src={meal?.imageUrl || Product}
          alt={meal?.name || "Meal Image"}
          className="w-full h-full object-cover"
          width={400}
          height={200}
        />
      </Box>

      {/* Content Section */}
      <Box className="p-4 flex flex-col gap-y-4">
        {/* Header: Category and Prep Time */}
        <Box className="flex justify-between items-center w-full text-textColorGray500">
          <Typography className="text-xs font-semibold text-[#6B46C1]">
            {meal?.category || ""}
          </Typography>
          {/*<Typography className="text-xs text-textColorGray500">
            {meal?.preparation_time || ""} mins
          </Typography>*/}
        </Box>

        {/* Title and Description */}
        <Typography className="text-xl font-bold text-textColor !font-cormorant">
          {meal?.name || ""}
        </Typography>
        <Typography className="text-sm text-textColorGray600">
          {meal?.description || ""}
        </Typography>

        {/* Select Option */}
        <Box className="w-full">
          <Typography className="text-xs text-textColorGray500 mb-1">
            Select Option
          </Typography>
          <PFDropdown
            textFieldProps={{
              label: optionTextField?.label || "Choose an option",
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
              onClick={() => setValue(Math.min(3, value + 1))}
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
            {sidesTextField?.label || "Choose side"}
          </Typography>
          <PFDropdown
            textFieldProps={{
              label: sidesTextField?.label || "Choose side",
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
            {ingredientTextField?.label || "Choose ingredients"}
          </Typography>
          <PFDropdown
            textFieldProps={{
              label: ingredientTextField?.label || "Choose ingredients",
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
          {/*<Typography className="text-xs mb-1">Note Allergy</Typography>*/}
          <Typography className="text-xs">
            {meal?.allergy_note || ""}
          </Typography>
        </Box>

        <Box className="mt-4">
          <button
            className="w-full font-medium shadow-md text-sm text-black border border-gray-200 bg-white rounded-full py-2 px-4"
            onClick={() => setIsOpen(false)}
            aria-label="Cancel"
          >
            Cancel
          </button>
        </Box>
        {/* Add to Checkout Button */}
        <Box className="-mt-2">
          <button
            className="w-full font-medium text-sm text-white bg-orange rounded-full py-2 px-4"
            onClick={handleAddToCheckout}
            aria-label="Add to checkout"
          >
            {isLoading ? (
              <CircularProgress className="text-white" size={24} />
            ) : (
              `Add to Checkout - ₦${formatAmount(meal?.price * value || 0)}`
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
                  src={meal?.imageUrl || Product}
                  alt={meal?.name || "Meal Image"}
                  fill
                  style={{ objectFit: "cover" }}
                />

                {/* Price Badge */}
                <Box className="absolute top-2 right-2 z-10">
                  {meal?.isActive ? (
                    <CashViewer
                      amount={meal?.price || 0}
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
                  {meal?.name || ""}
                </Typography>

                <Typography className="text-textColor font-light text-[12px] leading-[16px]">
                  {meal?.description || ""}
                </Typography>

                <Box className="flex flex-wrap gap-2 my-1">{renderTags()}</Box>
                <Box className="flex gap-x-1 items-start justify-start text-textOrange500">
                  {/*<ChefImage className="h-4 w-4" theme="primary" />*/}
                  <Typography className="text-[12px]">
                    {meal?.business?.name || ""}
                  </Typography>
                </Box>

                {/* Footer Actions */}
                <Box className="relative flex items-center text-textColor justify-between mt-2">
                  <Typography className="flex items-center gap-x-2 text-[12px] leading-[16px]">
                    {/*<ClockIcon
                      className="h-4 w-4 flex-shrink-0"
                      theme="primary"
                    />
                    <span>Prep time: {meal?.preparation_time || ""} mins</span>*/}
                    <Typography className="flex items-center gap-x-2 text-[12px]">
                      {renderStars(meal?.rating ?? null)}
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
