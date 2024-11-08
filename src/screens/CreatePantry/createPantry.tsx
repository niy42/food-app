/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFBadge } from "@/components/PFBadge/pfBadge";
import { Typography } from "@mui/material";
import Image from "next/image";
import React, { useState } from "react";
import Pantry from "@/assets/image/defaultPantry.jpg";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { PFDropdown } from "@/components/PFDropdown";
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { usePush } from "@/utils/usePush";
import { AuthRoutes } from "@/routes/auth.routes";
import { CashViewer } from "@/components/CashViewer";
import { pantryCategories, pantryMeals } from "@/constants";
import Checkbox from "@/assets/svg/Checkbox.svg";
import Check from "@/assets/svg/check.svg";

const CreatePantry = () => {
  const { handleNavigation } = usePush();
  const [selectedCategory, setSelectedCategory] = useState(pantryCategories[0]);
  const [selectedPastries, setSelectedPastries] = useState<any>([]);
  const [selectedPlan, setSelectedPlan] = useState<any>([]);

  const options = [
    {
      name: "Standard",
      value: "Standard",
      endIcon: selectedPlan.value === "Standard" ? <Check /> : <span />,
    },
    {
      name: "Deluxe",
      value: "Deluxe",
      endIcon: selectedPlan.value === "Deluxe" ? <Check /> : <span />,
    },
  ];

  const onSelect = (value: any, option: any) => {
    setSelectedPlan({
      name: option.name,
      value: option.value,
    });
  };

  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    horizontal: "center",
    vertical: "bottom",
  };

  const offset = {
    vertical: 0,
    horizontal: 0,
  };

  const textFieldProps: PFTextFieldProps = {
    className: "!h-8",
    inputClasses: "!h-8",
    defaultValue: options[0].name,
  };

  const handleClickCategories = (type: { id: number; name: string }) => {
    setSelectedCategory(type);
  };

  const isIdPresent = (id: number) => {
    return selectedPastries.some((item: any) => item.id === id);
  };

  const handleClickPastries = (type: {
    id: number;
    name: string;
    amount: number;
  }) => {
    const exists = selectedPastries.some(
      (pastry: any) => pastry.id === type.id
    );

    if (exists) {
      setSelectedPastries(
        selectedPastries.filter((pastry: any) => pastry.id !== type.id)
      );
    } else {
      setSelectedPastries([...selectedPastries, type]);
    }
  };

  return (
    <div className="flex flex-col gap-y-5">
      <div className="flex flex-row items-start justify-between">
        <div className="flex flex-col items-start basis-[55%] gap-y-2">
          <Typography className="!font-cormorant font-bold text-2xl">
            Create pantry
          </Typography>
          <Typography className="text-textColorGray500 text-xs font-medium">
            Select your company&apos;s pantry of meals. Team members would only
            able to select meals from the pantry you create
          </Typography>
        </div>
        <div className="flex flex-col items-start justify-end gap-y-[6px] basis-[20%] mt-2">
          <Typography className="text-textSecondaryGrey font-medium text-xs">
            Change preferred budget
          </Typography>
          <PFDropdown
            options={options}
            isForm
            alignDialog={alignDialog}
            textFieldProps={textFieldProps}
            offset={offset}
            onSelect={onSelect}
            itemClassName="!p-0"
          />
        </div>
      </div>
      <div className="flex flex-row gap-x-3 w-full overflow-x-auto hide-scrollbar">
        {pantryCategories.map((item, index) => (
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
      <div className="w-full flex flex-wrap gap-3 overflow-y-auto h-[calc(100vh-370px)] hide-scrollbar">
        {pantryMeals.map((item, index) => (
          <div className="flex flex-col basis-[23%] flex-1" key={index}>
            <div
              className={`relative cursor-pointer ${
                isIdPresent(item.id) && "border border-solid border-warning600"
              } w-full h-[115px] rounded-lg`}
              onClick={() => handleClickPastries(item)}
            >
              {isIdPresent(item.id) ? (
                <Checkbox className="absolute top-1 right-1 text-lg border border-solid border-white rounded-full" />
              ) : (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white " />
              )}
              <Image
                src={Pantry}
                alt="pantry-img"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <Typography className="font-medium text-sm mt-[6px]">
              {item.name}
            </Typography>
            <CashViewer
              amount={item.amount}
              valueClassName="text-sm font-medium text-textColorGray500"
              symbolClassName="text-sm font-medium text-textColorGray500 !font-jost"
            />
          </div>
        ))}
      </div>
      <div className="flex flex-row items-start mt-2 justify-between text-sm font-semibold">
        <Link
          href={AuthRoutes.paymentType}
          className="flex flex-row items-center justify-center"
        >
          <KeyboardBackspaceIcon className="mr-2 text-sm font-semibold" />
          Back
        </Link>
        <button
          className=" !h-8 bg-orange py-[6px] px-3 rounded-full text-white font-semibold text-xs"
          onClick={() => handleNavigation(AuthRoutes.reviewPantry)}
        >
          Review pantry (
          {!!selectedPastries?.length ? selectedPastries?.length : "0"})
        </button>
      </div>
    </div>
  );
};

export default CreatePantry;
