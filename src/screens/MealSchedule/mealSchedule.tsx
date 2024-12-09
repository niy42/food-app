import { PFButton } from "@/components/PFButton";
import { Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import DefaultImage from "@/assets/image/image.png";
import { PFDropdown } from "@/components/PFDropdown";
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";

const MealSchedule = () => {
  const daysValue = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const timesValue = ["Breakfast", "Lunch", "Dinner"];

  const dayOptions = daysValue.map((item) => ({
    value: item,
    name: item,
  }));

  const timeOptions = timesValue.map((item) => ({
    value: item,
    name: item,
  }));

  const dayTextfieldProps: PFTextFieldProps = {
    placeholder: "Select day",
    className: "h-8 text-sm",
    inputClasses: "h-8 text-sm",
  };

  const timeTextfieldProps: PFTextFieldProps = {
    placeholder: "Select time",
    className: "h-8 text-sm",
    inputClasses: "h-8 text-sm",
  };

  return (
    <div className="w-full h-full flex flex-col gap-y-6 bg-white rounded-2xl p-4 sm:p-0">
      <div className="flex flex-row items-center justify-between sm:p-2">
        <Typography className="font-bold !font-cormorant">Meal Schedule</Typography>
        <PFButton>Save</PFButton>
      </div>
      <div className="flex flex-row flex-wrap gap-3 sm:h-[calc(100vh-262px)] sm:overflow-y-auto sm:hide-scrollbar">
        {Array(6)
          .fill(null)
          .map((_, index) => (
            <div
              className="p-2 basis-[48%] flex flex-col gap-y-3 rounded border border-solid border-textInitialGrey sm:border-0 sm:basis-[100%]"
              key={index}
            >
              <div className="flex flex-row gap-x-2">
                <Image
                  src={DefaultImage}
                  alt="defaultPantry"
                  className="w-8 h-8 rounded-lg"
                />
                <Typography className="text-sm font-medium sm:text-xs sm:font-normal">
                  Party Jollof Rice with Chicken
                </Typography>
              </div>
              <div className="flex flex-row gap-x-2">
                <PFDropdown
                  options={dayOptions}
                  isForm
                  textFieldProps={dayTextfieldProps}
                />
                <PFDropdown
                  options={timeOptions}
                  isForm
                  textFieldProps={timeTextfieldProps}
                />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default MealSchedule;
