'use client'
import { PFButton } from "@/components/PFButton";
import { Box, RadioGroup, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React, { useState } from "react";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import Radio from "@mui/material/Radio";

export const PaymentType = () => {
  const [selectedValue, setSelectedValue] = useState(1);

  const handleRadioChange = (id: number) => {
    setSelectedValue(id);
  };

  const menuItemSubData = [
    {
      id: 1,
      firstText: "Split payment",
      secondText: "Payments are split between management and team members at a specific percentage",
    },
    {
      id: 2,
      firstText: "Solo payment",
      secondText: "A single party (management or team members) would be fully (100%) responsible for payments",
    },
  ];

  return (
    <div>
      <Typography className="font-cormorant text-4xl font-bold mb-4">
        Payment type
      </Typography>
      <Typography className="font-medium text-sm text-textColorGray500">
        Who is paying and how is payment handled
      </Typography>
      <Box className="mt-14">
        <form className="mt-8 flex flex-col gap-y-4">
        <RadioGroup value={selectedValue}>
            {menuItemSubData.map((item) => (
              <PFMenuItem
                onClick={() => handleRadioChange(item.id)}
                key={item.id}
                menuItemClassName="flex gap-2 justify-between items-center text-textColor w-full rounded-lg p-4 border-solid border-2 border-textColorGray500"
                startItem={
                  <Box className="flex flex-col gap-1">
                    <Typography className="text-xl font-semibold text-textColor font-jost ">
                      {item.firstText}
                    </Typography>
                    <Typography className="text-textColorGray500 text-sm font-medium">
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
          <PFButton className="mt-2 w-full text-base font-jost font-semibold">Continue</PFButton>
        </form>
      </Box>
      <Typography className="w-full text-center text-textColorGray500 mt-5">
        <Link
          href="#"
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-3xl" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};




