"use client";
import { PFButton } from "@/components/PFButton";
import { Box, RadioGroup, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React, { useState } from "react";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import Radio from "@mui/material/Radio";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";
import Checkbox from "@/assets/svg/Checkbox.svg";

export const menuItemSubData = [
  {
    id: 1,
    firstText: "Split payment",
    secondText:
      "Payments are split between management and team members at a specific percentage",
    splitMethodQA: "How is the payment split?",
    splitMethodQAOptions: [
      {
        id: 1,
        text: "Management",
        input: {
          radio: false,
          input: true,
        },
      },
      {
        id: 2,
        text: "Team Members",
        input: {
          radio: false,
          input: true,
        },
      },
    ],
  },
  {
    id: 2,
    firstText: "Solo payment",
    secondText:
      "A single party (management or team members) would be fully (100%) responsible for payments",
    splitMethodQA: "Who is paying?",
    splitMethodQAOptions: [
      {
        id: 1,
        text: "Management",
        input: {
          radio: true,
          input: false,
        },
      },
      {
        id: 2,
        text: "Team Members",
        input: {
          radio: true,
          input: false,
        },
      },
    ],
  },
];

export const PaymentType = () => {
  const [selectedValue, setSelectedValue] = useState(0);
  const [selectedSubValue, setSelectedSubValue] = useState(0);
  const { handleNavigation } = usePush();
  const [percentValue, setPercentValue] = useState<{ [key: number]: string }>(
    {}
  );

  return (
    <div>
      <Typography className="!font-cormorant text-2xl font-bold mb-[6px]">
        Payment type
      </Typography>
      <Typography className="font-medium text-xs text-textColorGray500 mt-2">
        Who is paying and how is payment handled
      </Typography>
      <Box className="mt-9 overflow-y-auto h-[calc(100vh-300px)]">
        <form className="flex flex-col gap-y-9">
          <RadioGroup value={selectedValue} className="flex flex-col gap-y-2">
            {menuItemSubData.map((item) => (
              <PFMenuItem
                onClick={() => setSelectedValue(item.id)}
                key={item.id}
                className="p-0"
                menuItemClassName="flex flex-col gap-y-[6px] text-textColor w-full rounded-lg p-3 pr-1 border-solid border border-otpBorder"
                startClassName="w-full"
                startItem={
                  <Box className="flex justify-between items-center w-full ">
                    <Typography className="font-semibold text-textColor">
                      {item.firstText}
                    </Typography>
                    <Radio
                      checked={selectedValue === item.id}
                      onChange={() => setSelectedValue(item.id)}
                      checkedIcon={<Checkbox />}
                      icon={
                        <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
                      }
                    />
                  </Box>
                }
                centerItem={
                  <Box className="pr-6">
                    <Typography className="text-textColorGray500  text-xs font-medium">
                      {item.secondText}
                    </Typography>
                  </Box>
                }
                centerClassName="w-full"
                endItem={
                  selectedValue === item.id ? (
                    <Box>
                      <Typography className="font-medium text-textColor mt-3 text-sm mb-2 pr-6">
                        {item.splitMethodQA}
                      </Typography>
                      <Box className="pr-6">
                        {item.splitMethodQAOptions?.map((item) => (
                          <RadioGroup key={item.id}>
                            <Box key={item.id} className="mb-3">
                              <Box className="flex gap-4 items-center w-full">
                                <Box className={item.id === 0 ? "" : "w-full"}>
                                  {item.input.radio ? (
                                    <PFMenuItem
                                      onClick={() =>
                                        setSelectedSubValue(item.id)
                                      }
                                      className="p-0"
                                      menuItemClassName="pr-1 rounded-lg border-solid border border-textColorGray500 text-sm"
                                      startItem={
                                        <Box className="flex justify-between items-center h-6">
                                          <Typography className="text-sm font-normal text-textColor font-jost">
                                            {item.text}
                                          </Typography>
                                          <Radio
                                            checked={
                                              selectedSubValue === item.id
                                            }
                                            onChange={() =>
                                              setSelectedSubValue(item.id)
                                            }
                                            checkedIcon={<Checkbox />}
                                            icon={
                                              <span className="!w-4 !h-4 rounded-full border border-solid border-otpBorder" />
                                            }
                                          />
                                        </Box>
                                      }
                                      startClassName="w-full"
                                    />
                                  ) : (
                                    <PFTextField
                                      defaultValue={item.text}
                                      readOnly
                                      inputClasses="text-sm font-normal text-textColor"
                                      className="rounded-xl text-sm  border-textColorGray500 basis-[60%]"
                                    />
                                  )}
                                </Box>
                                {item.input.input ? (
                                  <Box className="basis-[40%]">
                                    <PFTextField
                                      endIcon={<Box className="text-sm">%</Box>}
                                      type="number"
                                      value={percentValue[item.id]}
                                      onChange={(e) => {
                                        let inputValue = e.target.value;
                                        inputValue === "" ||
                                        (Number(inputValue) >= 1 &&
                                          Number(inputValue) <= 100)
                                          ? setPercentValue((prevState) => ({
                                              ...prevState,
                                              [item.id]:
                                                inputValue,
                                            }))
                                          : null;
                                      }}
                                      className="rounded-xl  border-textColorGray500 text-sm"
                                    />
                                  </Box>
                                ) : null}
                              </Box>
                            </Box>
                          </RadioGroup>
                        ))}
                      </Box>
                    </Box>
                  ) : null
                }
                endClassName="w-full"
              />
            ))}
          </RadioGroup>
          <PFButton
            className="w-full text-base font-semibold"
            onClick={() => handleNavigation(AuthRoutes.createPantry)}
          >
            Continue
          </PFButton>
        </form>
      </Box>
      <Typography className="w-full text-center text-textColorGray500 mt-6 text-sm">
        <Link
          href={AuthRoutes.subscription}
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-sm" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};
