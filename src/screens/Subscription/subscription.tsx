"use client";
import { PFButton } from "@/components/PFButton";
import { Box, Typography, RadioGroup, Radio } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React, { useState } from "react";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";
import Checkbox from '@/assets/svg/Checkbox.svg'

export const Subscription = () => {
  const [selectedValue, setSelectedValue] = useState(1);
    const { handleNavigation } = usePush();


  const handleRadioChange = (id: number) => {
    setSelectedValue(id);
  };

  const menuItemSubData = [
    {
      id: 1,
      firstText: "Standard",
      secondText: "Ranging from ₦4,000 - ₦5,000 | 2 portions per plate",
    },
    {
      id: 2,
      firstText: "Deluxe",
      secondText: "Ranging from ₦5,100 - ₦7,000  |  3 portions per plate",
    },
    {
      id: 3,
      firstText: "Deluxe Extra",
      secondText: "Ranging from ₦7,100 - ₦8,500  |  3 portions per plate",
    },
    {
      id: 4,
      firstText: "Premium",
      secondText: "Ranging from ₦8,600 upwards  |  4+ portions per plate",
    },
  ];

  return (
    <div>
      <Typography className="!font-cormorant text-2xl font-bold text-textColor">
        Preferred budget
      </Typography>
      <Typography className="font-medium text-xs text-textColorGray500 mb-6 mt-2">
        Let us know your preferred budget package
      </Typography>
      <Box className="h-[calc(100vh-280px)] overflow-y-auto">
        <form className=" flex flex-col gap-y-6">
          <RadioGroup value={selectedValue} className="flex flex-col gap-y-2">
            {menuItemSubData.map((item) => (
              <PFMenuItem
                onClick={() => handleRadioChange(item.id)}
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
                    checked={selectedValue === item.id}
                    onChange={() => handleRadioChange(item.id)}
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
            onClick={() => handleNavigation(AuthRoutes.paymentType)}
          >
            Continue
          </PFButton>
        </form>
      </Box>
      <Typography className="w-full text-center text-textColorGray500 mt-6 text-sm">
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
