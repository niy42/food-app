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
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import { CashViewer } from "../CashViewer";
import { PFModal } from "../PFModal";
import ClockIcon from "@/assets/svg/clock.svg";
import StarIcon from "@/assets/svg/star.svg";
import Product from "@/assets/image/qtyImage.jpg";
import ChefImage from "@/assets/svg/chef-hat.svg";
import Image, { StaticImageData } from "next/image";
import { addToCheckout } from "@/service/order.service";
import { useToast } from "@/utils/useToast";
import { PFDropdown } from "../PFDropdown";
import { formatAmount } from "@/utils/formatAmount";
import {
  ingredientTextField,
  optionTextField,
  sidesTextField,
} from "./pfMealCard.constant";
import { DietaryNeeds } from "../DietaryNeeds";
import { PFTextArea } from "../PFTextArea/pfTextArea";
import { capitalizeFirstLetter } from "@/utils/helpers";
import classNames from "classnames";
import { useDashboardData } from "@/utils/useDashboardData";
import useFetchAppData from "../DashboardLayout/hooks/useFetchAppData";
import { NAIRA } from "@/utils/constants";

export interface PFMealDetailsCardProps {
  containerClassName?: string;
  mealCardContainerClassName?: string;
  mealImageContainerClassName?: string;
  data?: any;
  children?: (props: {
    openModal: () => void;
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
  mealCardContainerClassName,
  mealImageContainerClassName,
  data,
  children,
  sx,
}) => {
  const meal = data?.pantryItem ?? data;
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [value, setValue] = useState(1);
  const [selectedAllergens, setSelectedAllergens] = useState<string[]>([]);
  const [selectedSides, setSelectedSides] = useState([])
  const { successToast, errorToast } = useToast();
  const { handleFetchCheckout } = useFetchAppData();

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
      ...(selectedAllergens?.length ? {allergens: selectedAllergens} : {}),
      ...(selectedSides?.length ? {sides: selectedSides?.map((item: any) => item?.id)} : {})
    };
    try {
      await addToCheckout(reqData);
      await handleFetchCheckout();
      setIsOpen(false);
      successToast("Meal added to checkout!");
    } catch (error: any) {
      errorToast(error?.message);
      console.error(error);
    }
    setIsLoading(false);
  };

  const totalSidesAmount = selectedSides?.reduce((price, item: any) => +price + +item?.price, 0)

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
console.log(meal)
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

  // Modal Content for Desktop
  const DesktopModalContent = () => (
    <Box className="flex flex-row px-4 py-3 gap-x-6 h-[500px]">
      {/* Left Section - Image and Description */}
      <Box className="flex flex-col gap-y-2 basis-[45%]">
        <Box className="w-full h-[250px] overflow-hidden rounded-lg">
          <Image
            src={meal?.imageUrl || Product}
            alt={meal?.name || "Meal Image"}
            className="w-full h-full object-cover rounded-lg"
            width={366}
            height={289}
          />
        </Box>
        <Box className="mt-2 flex justify-between items-center w-full flex-row text-textColorGray500">
          <Typography className="text-xs rounded-full py-1">
            {meal?.category || ""}
          </Typography>
          {
            <Typography className="text-xs text-textColorGray500">
              {meal?.preparation_time ? `${meal?.preparation_time} mins` : ""}
            </Typography>
          }
        </Box>

        <Typography className="!text-2xl !font-bold !capitalize text-textColor !font-cormorant">
          {meal?.name || ""}
        </Typography>
        <Box className="flex gap-x-1 items-start justify-start text-textOrange500">
          <ChefImage className="h-4 w-4" theme="primary" />
          <Typography className="text-[12px]">
            {capitalizeFirstLetter(meal?.business?.name) || ""}
          </Typography>
        </Box>
        <Typography className="text-sm text-textColorGray600">
          {meal?.description || ""}
        </Typography>
        <DietaryNeeds meal={meal} truncateTags />
      </Box>

      {/* Right Section - Options and Checkout */}
      <Box className="flex flex-col justify-between h-full basis-[55%] overflow-y-auto">
        <Box className="flex flex-col gap-y-6">
          <Box className="w-full flex justify-end">
            <CloseIcon
              onClick={() => setIsOpen(false)}
              className="text-textColorGray500 cursor-pointer"
            />
          </Box>

          <Box className="flex flex-row gap-x-4 items-center">
          {/* SIDE OPTIONS */}
          <Box className="flex-1">
            <Typography className="text-xs text-textColorGray500 mb-1">
              {sidesTextField?.label || "Choose side"}
            </Typography>
            <PFDropdown
              textFieldProps={{
                label: sidesTextField?.label || "Choose side",
                placeholder: sidesTextField?.placeholder || "Choose side",
                labelOnTop: false,
                className: `border border-gray-300 rounded-md text-sm ${
                  !meal?.sides?.length && "!grayscale !cursor-not-allowed"
                }`,
                disabled: !meal?.sides?.length,
                inputProps: {
                  className: !meal?.sides?.length
                    ? "!grayscale !cursor-not-allowed"
                    : "",
                },
              }}
              selectedValues={selectedSides}
              disabled={!meal?.sides?.length}
              isForm
               onSelectedValues={(event) => {
                setSelectedSides(event)
            }}
            keepOpen
              hasCheck
              isMultipleSelect
              options={(meal?.sides ?? [])?.map((item: any) => ({...item, value: item, name: `${item?.name} - ${NAIRA}${item?.price}`}))}
              itemTextClassName="text-sm text-textColorGray600"
              itemClassName="bg-white !py-2"
            />
          </Box>

            {/* <Box className="flex-1">
              <Typography className="text-xs text-textColorGray500 mb-1">
                Select Option
              </Typography>
              <PFDropdown
                textFieldProps={{
                  label: optionTextField?.label || "Choose an option",
                  placeholder:
                    optionTextField?.placeholder || "Choose an option",
                  labelOnTop: false,
                  className: "border border-gray-300 rounded-md text-sm",
                  disabled: ![]?.length,
                  inputProps: {
                    className: ![]?.length
                      ? "!grayscale !cursor-not-allowed"
                      : "",
                  },
                }}
                isForm
                disabled={![]?.length}
                options={[]}
                itemTextClassName="text-sm text-textColorGray600"
                itemClassName="bg-white !py-2"
                dialogWidth={300}
              />
            </Box> */}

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

          <Box className="flex-1">
            <Typography className="text-xs text-textColorGray500 mb-1">
              Select Allergens
            </Typography>
            <PFDropdown
              textFieldProps={{
                label: "Choose allergens",
                placeholder: "Choose allergens",
                labelOnTop: false,
                className: "border border-gray-300 rounded-md text-sm",
                disabled: !meal?.allergens?.length,
                inputProps: {
                  className: !meal?.allergens?.length
                    ? "!grayscale !cursor-not-allowed"
                    : "",
                },
              }}

              selectedValues={selectedAllergens}
              disabled={!meal?.allergens?.length}
              options={meal?.allergens || []}
              onSelectedValues={(event) => {
                setSelectedAllergens(event);
              }}
              hasCheck
              isForm
              keepOpen
              isMultipleSelect
              itemTextClassName="text-sm text-textColorGray600"
              itemClassName="bg-white !py-2"
              dialogWidth={300}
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
                placeholder:
                  ingredientTextField?.placeholder || "Choose ingredients",
                labelOnTop: false,
                className: `border border-gray-300 rounded-md text-sm ${
                  !meal?.optionalIngredients?.length &&
                  "!grayscale !cursor-not-allowed"
                }`,
                disabled: !meal?.optionalIngredients?.length,
                inputProps: {
                  className: !meal?.optionalIngredients?.length
                    ? "!grayscale !cursor-not-allowed"
                    : "",
                },
              }}
              disabled={!meal?.optionalIngredients?.length}
              isMultipleSelect
              isForm
              keepOpen
              hasCheck
              options={
                meal?.optionalIngredients?.map((ingredient: any) => ({
                  value: ingredient.id,
                  name: ingredient.name,
                })) ?? []
              }
              itemTextClassName="text-sm text-textColorGray600"
              itemClassName="bg-white !py-2"
            />
          </Box>
        </Box>

        {/* Note Allergy */}
        <Box className="flex flex-col gap-y-4">
          {/* <Box className="w-full text-textColorGray500">
            <Typography className="text-sm mb-1 !font-medium">
              Note Allergy
            </Typography>
            <Typography className="text-xs">
              {meal?.allergy_note || "No notes from vendor"}
            </Typography>
          </Box> */}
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
                `Add to Checkout - ₦${formatAmount((meal?.price * value || 0) + totalSidesAmount)}`
              )}
            </button>
          </Box>
        </Box>
      </Box>
    </Box>
  );

  // Modal Content for Mobile
  const MobileModalContent = () => (
    <Box className="flex flex-col w-full rounded-lg pt-6">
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
          <Typography className="text-xs text-textColorGray500">
            {meal?.preparation_time || ""} mins
          </Typography>
        </Box>

        {/* Title and Description */}
        <Typography className="text-xl font-bold text-textColor !font-cormorant">
          {meal?.name || ""}
        </Typography>
        <Typography className="text-sm text-textColorGray600">
          {meal?.description || ""}
        </Typography>


        <Box className="w-full">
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
            keepOpen
            onSelect={(e) => {

            }}
            disabled={meal?.sides?.length > 0 ? false : true}
            options={(meal?.sides ?? [])?.map((item: any) => ({...item, name: `${item?.name} - ${NAIRA}${item?.price}`}))}
            itemTextClassName="text-sm text-textColorGray600"
            itemClassName="bg-white !py-2"
          />
        </Box>
        {/* <Box className="w-full">
          <Typography className="text-xs text-textColorGray500 mb-1">
            Select Option
          </Typography>
          <PFDropdown
            textFieldProps={{
              label: optionTextField?.label || "Choose an option",
              labelOnTop: false,
              className: "border border-gray-300 rounded-md text-sm w-full",
            }}
            disabled={![].length}
            isForm
            options={[]}
            itemTextClassName="text-sm text-textColorGray600"
            itemClassName="bg-white !py-2"
            dialogWidth={100}
          />
        </Box> */}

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
            keepOpen
            isForm
            options={
              meal?.optionalIngredients?.map((ingredient: any) => ({
                name: ingredient.name,
                value: ingredient.id,
              })) ?? []
            }
            disabled={meal?.optionalIngredients?.length > 0 ? false : true}
            itemTextClassName="text-sm text-textColorGray600"
            itemClassName="bg-white !py-2"
          />
        </Box>

        {/* Note Allergy */}
        <Box className="w-full mt-8 text-textColorGray500">
          <PFTextArea
            className="w-full text-xs"
            placeholder="Enter allergy note"
          />
          <Box className="w-full text-textColorGray500 !mt-4">
            <Typography className="text-xs !font-medium !mb-2">
              Note Allergy
            </Typography>
            <Typography className="text-xs">
              {meal?.allergy_note || "No notes from vendor"}
            </Typography>
          </Box>
        </Box>

        <Box className="mt-4">
          <button
            className="w-full font-medium shadow-md text-sm text-textColorGray600 border border-gray-200 bg-white rounded-full py-2 px-4"
            onClick={() => setIsOpen(false)}
            aria-label="Cancel"
          >
            Cancel
          </button>
        </Box>
        {/* Add to Checkout Button */}
        <Box className="!-mt-1">
          <button
            className="w-full font-medium text-sm text-white bg-orange rounded-full py-2 px-4"
            onClick={handleAddToCheckout}
            aria-label="Add to checkout"
          >
            {isLoading ? (
              <CircularProgress className="text-white" size={24} />
            ) : (
              `Add to Checkout - ₦${formatAmount((meal?.price * value || 0) + totalSidesAmount)}`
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
          children({ openModal, mealData })
        ) : (
          <Box className={classNames("", mealCardContainerClassName)}>
            <CardContent className="flex flex-col p-3">
              <Box
                className={classNames(
                  "relative w-full h-[170px] rounded-lg overflow-hidden",
                  mealImageContainerClassName
                )}
              >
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
              <Box className="relative flex flex-col gap-y-2 mt-4 h-[132px]">
                <Typography className="font-bold text-textColor text-[16px] leading-[22px] truncate">
                  {meal?.name || ""}
                </Typography>
                <Typography className="text-textColor font-light text-[12px] leading-[16px] truncate">
                  {meal?.description || ""}
                </Typography>
                <DietaryNeeds meal={meal} />
                <Box className="flex gap-x-1 items-start justify-start text-textOrange500">
                  <ChefImage className="h-4 w-4" theme="primary" />
                  <Typography className="text-[12px]">
                    {capitalizeFirstLetter(meal?.business?.name) || ""}
                  </Typography>
                </Box>

                {/* Footer Actions */}
                <Box className="flex items-center text-textColor justify-between pt-2">
                  <Typography className="flex items-center gap-x-2 text-[12px] leading-[16px]">
                    {meal?.preparation_time && (
                      <>
                        <ClockIcon
                          className="h-4 w-4 flex-shrink-0"
                          theme="primary"
                        />
                        <span className="!text-textColorGray500">
                          Prep time: {meal?.preparation_time || "0:00"} mins
                        </span>
                      </>
                    )}
                    <Typography className="flex items-center gap-x-2 text-[12px]">
                      {renderStars(meal?.rating ?? null)}
                    </Typography>
                  </Typography>
                </Box>
                <Box className="absolute right-2 bottom-2 flex items-center gap-x-2">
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
            </CardContent>
          </Box>
        )}
      </Card>

      {/* Unified Modal with Responsive Content */}
      <PFModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="w-full max-w-[800px] bg-white shadow-lg sm:rounded-2xl sm:p-6 rounded-t-2xl p-0"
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
