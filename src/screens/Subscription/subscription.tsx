"use client";
import { PFButton } from "@/components/PFButton";
import { Box, Typography, RadioGroup, Radio } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React, { useState } from "react";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";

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
      <Typography className="!font-cormorant text-4xl font-bold text-textColor">
        Preferred budget
      </Typography>
      <Typography className="font-medium text-sm text-textColorGray500 mb-4">
        Let us know your preferred budget package
      </Typography>
      <Box className="h-[calc(100vh-280px)] overflow-y-auto">
        <form className=" flex flex-col ">
          <RadioGroup value={selectedValue}>
            {menuItemSubData.map((item) => (
              <PFMenuItem
                onClick={() => handleRadioChange(item.id)}
                key={item.id}
                menuItemClassName="flex gap-2 justify-between items-center text-textColor w-full rounded-lg p-4 border-solid border-2 border-textColorGray500"
                startItem={
                  <Box className="flex flex-col gap-1">
                    <Typography className=" text-2xl font-semibold text-textColor font-cormorant ">
                      {item.firstText}
                    </Typography>
                    <Typography className="text-textColorGray500 text-sm font-medium font-jost">
                      {item.secondText}
                    </Typography>
                  </Box>
                }
                endItem={
                  <Radio
                    checked={selectedValue === item.id}
                    onChange={() => handleRadioChange(item.id)}
                  />
                }
                endClassName="self-start"
              />
            ))}
          </RadioGroup>
          <PFButton
            className="mt-2 w-full text-base font-jost font-semibold"
            onClick={() => handleNavigation(AuthRoutes.paymentType)}
          >
            Continue
          </PFButton>
        </form>
      </Box>
      <Typography className="w-full text-center text-textColorGray500 mt-5">
        <Link
          href={AuthRoutes.inviteMembers}
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-3xl" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};
