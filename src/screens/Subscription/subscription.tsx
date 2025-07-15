/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { PFButton } from "@/components/PFButton";
import { Box, Typography, RadioGroup, Radio } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React, { useState } from "react";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";
import Checkbox from "@/assets/svg/Checkbox.svg";
import { appendQueryParams, setTempSub } from "@/utils/utils";
import { menuItemSubData } from "./subscription.constant";

interface SubProps {
  id: number;
  firstText: string;
  value: string;
  secondText: string;
}

export const Subscription = () => {
  const [selectedValue, setSelectedValue] = useState<SubProps>(
    menuItemSubData[0]
  );
  const { handleNavigation } = usePush();

  const handleRadioChange = (item: SubProps) => {
    setSelectedValue(item);
  };

  const gotoPaymentType = () => {
    setTempSub(selectedValue.value);
    const link = appendQueryParams(AuthRoutes.paymentType, {
      sub: btoa(selectedValue.value),
    });
    handleNavigation(link);
  };

  return (
    <div>
      <Typography className="!font-cormorant text-2xl font-bold text-textColor">
        Preferred budget
      </Typography>
      <Typography className="font-medium text-xs text-textColorGray500 mb-10 md:mb-4 mt-2">
        Let us know your preferred budget package
      </Typography>
      <Box className="h-[calc(100vh-260px)] overflow-y-auto hide-scrollbar">
        <form className=" flex flex-col gap-y-6">
          <RadioGroup
            value={selectedValue.id}
            className="flex flex-col gap-y-4 md:gap-y-2"
          >
            {menuItemSubData.map((item) => (
              <PFMenuItem
                onClick={() => handleRadioChange(item)}
                key={item.id}
                className="p-0"
                menuItemClassName="p-3 pr-1 flex gap-2 justify-between items-center text-textColor w-full rounded-lg border-solid border border-otpBorder"
                startItem={
                  <Box className="flex flex-col gap-[6px]">
                    <Typography className="font-semibold text-textColor !font-cormorant ">
                      {item.firstText}
                    </Typography>
                    <Typography className="text-textColorGray500 text-xs font-medium">
                      {item.secondText}
                    </Typography>
                  </Box>
                }
                endItem={
                  <Radio
                    checked={selectedValue.id === item.id}
                    onChange={() => handleRadioChange(item)}
                    checkedIcon={<Checkbox />}
                    icon={
                      <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
                    }
                  />
                }
                endClassName="self-start"
              />
            ))}
          </RadioGroup>
          <PFButton
            className="w-full text-base font-jost font-semibold"
            onClick={gotoPaymentType}
          >
            Continue
          </PFButton>
        </form>
      </Box>
      <Typography className="w-full text-center text-textColorGray500 md:mt-3 text-sm">
        <Link
          href={AuthRoutes.inviteMembers}
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-sm" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};
