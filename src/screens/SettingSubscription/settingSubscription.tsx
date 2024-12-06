import { PFButton } from "@/components/PFButton";
import { Typography } from "@mui/material";
import React from "react";
import { options } from "../CreatePantry/create-pantry.constant";
import { PFDropdown } from "@/components/PFDropdown";
import useSettingSubscription from "./hooks/useSettingSubscription";
import Check from "@/assets/svg/check.svg";

const SettingSubscription = () => {
  const {
    selectedPlan,
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    business,
  } = useSettingSubscription();

  return (
    <div className="h-full w-full bg-white rounded-2xl p-4 flex flex-col gap-y-6">
      <div className="flex flex-row sm:flex-col items-center sm:items-start justify-between sm:gap-y-1">
        <div className="flex flex-col gap-y-1">
          <Typography className="font-bold !font-cormorant">
            Manage subscriptions
          </Typography>
          <Typography className="text-xs text-textColorGray500 sm:hidden">
            Control how meals are subscribed for and specifically for team
            groups
          </Typography>
        </div>
        <PFButton className="sm:w-full">Save changes</PFButton>
      </div>
      <div className="flex flex-col w-[45%] sm:w-full gap-y-[10px] sm:mt-3">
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
          itemTextClassName="text-xs font-medium text-textSecondaryGrey"
          value={selectedPlan}
        />
        <div className="flex flex-col w-full gap-y-1">
          <div className="flex flex-row sm:flex-col sm:gap-y-1 items-center justify-between text-xs sm:mb-3">
            <Typography className="text-xs">
              Payment type:{" "}
              <span className="font-semibold">
                {business?.management_percentage === 100 ||
                business?.member_percentage === 100
                  ? "Solo"
                  : "Split"}{" "}
                payment
              </span>
            </Typography>
            <button className="underline sm:text-start sm:w-full">Edit payment type</button>
          </div>
          <Typography className="text-xs ml-3 sm:ml-0">
            Management:{" "}
            <span className="font-medium">
              {business?.management_percentage || 0}%
            </span>
          </Typography>
          <Typography className="text-xs ml-3 sm:ml-0">
            Team members:{" "}
            <span className="font-medium">{business?.member_percentage || 0}%</span>
          </Typography>
        </div>
      </div>
      <div className="flex flex-col gap-y-1">
        <Typography className="!font-cormorant text-xs font-bold">
          Group payment type
        </Typography>
        <div className="sm:block grid grid-cols-[repeat(3,_minmax(0,_1fr))] gap-4 w-[calc((3_*_min(1fr)+_8px*2)_+_8px)] h-[calc(100vh-460px)] overflow-y-auto hide-scrollbar">
          {/* {Array(5)
            .fill(null)
            .map((_, index) => (
              <div
                className="border border-solid border-otpBorder rounded-lg p-3 flex flex-col gap-y-1"
                key={index}
              >
                <div className="flex flex-row items-center justify-between">
                  <span className="bg-otpBorder p-1 text-xs rounded-2xl">
                    Split payment
                  </span>
                  <button className="text-xs underline">Edit</button>
                </div>
                <Typography className="text-xs font-semibold">
                  Executives
                </Typography>
                <Typography className="text-xs">
                  Management: <span className="font-semibold">70%</span>
                </Typography>
                <Typography className="text-xs">
                  Team members: <span className="font-semibold">30%</span>
                </Typography>
              </div>
            ))} */}
          <div className="h-full w-full flex items-center justify-center">
            <Typography className="text-center text-xs text-textColorGray500 font-medium">
              You have no Group payment yet.
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingSubscription;
