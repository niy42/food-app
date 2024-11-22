import { PFButton } from "@/components/PFButton";
import { Typography } from "@mui/material";
import React from "react";
import { options } from "../CreatePantry/create-pantry.constant";
import { PFDropdown } from "@/components/PFDropdown";
import useSettingSubscription from "./hooks/useSettingSubscription";
import Check from "@/assets/svg/check.svg";

const SettingSubscription = () => {
  const { selectedPlan, alignDialog, offset, textFieldProps, onSelect } =
    useSettingSubscription();
  return (
    <div className="h-full w-full bg-white rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-y-1">
          <Typography className="font-bold !font-cormorant">
            Manage subscriptions
          </Typography>
          <Typography className="text-xs text-textColorGray500">
            Control how meals are subscribed for and specifically for team
            groups
          </Typography>
        </div>
        <PFButton>Save changes</PFButton>
      </div>
      <div>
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
        <div>
          <div>
            <Typography>Payment type: Split payment</Typography>
            <button>Edit payment type</button>
          </div>
          <Typography>Management: 50%</Typography>
          <Typography>Team members: 50%</Typography>
        </div>
      </div>
      <div className="grid grid-cols-[repeat(3,_minmax(0,_1fr))] gap-4 w-[calc((3_*_min(1fr)+_16px*2)_+_16px)]">
        
      </div>
    </div>
  );
};

export default SettingSubscription;
