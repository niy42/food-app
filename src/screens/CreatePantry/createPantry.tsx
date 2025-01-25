/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { PFBadge } from "@/components/PFBadge/pfBadge";
import { Typography } from "@mui/material";
import Image from "next/image";
import Pantry from "@/assets/image/pf-default.jpg";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { PFDropdown } from "@/components/PFDropdown";
import { CashViewer } from "@/components/CashViewer";
import Checkbox from "@/assets/svg/Checkbox.svg";
import useCreatePantry from "./hooks/useCreatePantry";
import { options } from "./create-pantry.constant";
import Check from "@/assets/svg/check.svg";
import EmptyState from "@/assets/svg/orders-empty.svg";

const CreatePantry = () => {
  const {
    selectedCategory,
    selectedPastries,
    onSelect,
    alignDialog,
    offset,
    textFieldProps,
    handleClickCategories,
    isIdPresent,
    handleClickPastries,
    selectedPlan,
    backLink,
    allPantryCategories,
    allPantry,
    handleGoToReviewPantry,
  } = useCreatePantry();

  return (
    <div className="flex flex-col gap-y-5">
      <div className="flex flex-row sm:flex-col items-start justify-between">
        <div className="flex flex-col items-start basis-[55%] gap-y-2">
          <Typography className="!font-cormorant font-bold text-2xl">
            Create pantry
          </Typography>
          <Typography className="text-textColorGray500 text-xs font-medium">
            Select your company&apos;s pantry of meals. Team members would only
            able to select meals from the pantry you create
          </Typography>
        </div>
        <div className="flex flex-col items-start justify-end gap-y-[6px] basis-[20%] mt-2 sm:mt-3 sm:basis-[100%]">
          <Typography className="text-textSecondaryGrey font-medium text-xs">
            Change preferred budget
          </Typography>
          <PFDropdown
            options={options.map((item) => ({
              ...item,
              endIcon: selectedPlan.value === item.value ? <Check /> : <span />,
            }))}
            isForm
            alignDialog={alignDialog}
            textFieldProps={textFieldProps}
            offset={offset}
            onSelect={onSelect}
            itemClassName="!p-0"
            value={selectedPlan}
          />
        </div>
      </div>
      <div className="flex flex-row gap-x-3 w-full overflow-x-auto hide-scrollbar">
        {allPantryCategories.map((item: any, index: number) => (
          <PFBadge
            className={`py-1 px-4 rounded-[40px] cursor-pointer ${
              selectedCategory.id === item.id
                ? "bg-badgeSecondary font-medium"
                : "bg-textInitialGrey"
            } text-xs `}
            key={index}
            onClick={() => handleClickCategories(item)}
          >
            {item.name}
          </PFBadge>
        ))}
      </div>
      {!!allPantry?.length ? (
        <div className="grid grid-cols-[repeat(4,_minmax(0,_1fr))] overflow-y-auto sm:grid-cols-[repeat(2,_minmax(0,_1fr))] gap-[18px] w-[calc((4_*_min(1fr)+_8px*2)_+_8px)] sm:w-[calc((2_*_min(1fr)+_8px*2)_+_8px)] h-[calc(100vh-370px)] sm:h-[calc(100vh-420px)] hide-scrollbar">
          {allPantry.map((item: any, index: number) => (
            <div
              className="flex flex-col basis-[23%] sm:basis-[48%] flex-1"
              key={index}
            >
              <div
                className={`relative cursor-pointer ${
                  isIdPresent(item.id) &&
                  "border border-solid border-warning600"
                } w-full h-[115px] rounded-lg`}
                onClick={() => handleClickPastries(item)}
              >
                {isIdPresent(item.id) ? (
                  <Checkbox className="absolute top-1 right-1 text-lg border border-solid border-white rounded-full" />
                ) : (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white " />
                )}
                <Image
                  src={item?.imageUrl || Pantry}
                  // src={Pantry}
                  alt="pantry-img"
                  className={`w-full h-full object-cover rounded-lg ${
                    !item?.isActive && "opacity-60 cursor-not-allowed"
                  }`}
                  width={100}
                  height={100}
                />
              </div>
              <Typography
                className={`font-medium text-sm mt-[6px] ${
                  !item?.isActive && "text-textColorGray500"
                }`}
              >
                {item.name}
              </Typography>
              <CashViewer
                amount={item.price}
                valueClassName="text-sm font-medium text-textColorGray500"
                symbolClassName="text-sm font-medium text-textColorGray500"
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white w-full h-[calc(100vh-370px)] rounded-lg flex items-center justify-center">
          <div className="h-full w-full flex flex-col items-center justify-center text-center gap-y-2">
            <EmptyState className="h-[100px] w-[100px]" />
            <Typography className="text-lg font-bold text-textColor !font-cormorant mt-1">
              No Pantry yet.
            </Typography>
            <Typography className=" text-center text-xs text-textColorGray500">
              No meals under this category.
            </Typography>
          </div>
        </div>
      )}
      <div className="flex flex-row items-start mt-2 justify-between text-sm font-semibold">
        <Link
          href={backLink}
          className="flex flex-row items-center justify-center"
        >
          <KeyboardBackspaceIcon className="mr-2 text-sm font-semibold" />
          Back
        </Link>
        <button
          className="!h-8 bg-orange py-[6px] px-3 rounded-full text-white font-semibold text-xs"
          onClick={handleGoToReviewPantry}
        >
          Review pantry (
          {!!selectedPastries?.length ? selectedPastries?.length : "0"})
        </button>
      </div>
    </div>
  );
};

export default CreatePantry;
