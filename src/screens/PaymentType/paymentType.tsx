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

export const PaymentType = () => {
  const [selectedValue, setSelectedValue] = useState(0);
  const [selectedSubValue, setSelectedSubValue] = useState(0);
    const { handleNavigation } = usePush();


  const menuItemSubData = [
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
      splitMethodQA: "How is the payment split?",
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

  return (
    <div>
      <Typography className="!font-cormorant text-4xl font-bold mb-4">
        Payment type
      </Typography>
      <Typography className="font-medium text-sm text-textColorGray500">
        Who is paying and how is payment handled
      </Typography>
      <Box className="mt-14 overflow-y-auto h-[calc(100vh-370px)]">
        <form className="mt-8 flex flex-col gap-y-4">
          <RadioGroup value={selectedValue}>
            {menuItemSubData.map((item) => (
              <PFMenuItem
                onClick={() => setSelectedValue(item.id)}
                key={item.id}
                menuItemClassName="flex flex-col gap-2  text-textColor w-full rounded-lg p-4 border-solid border-2 border-textColorGray500"
                startClassName="w-full"
                startItem={
                  <Box className="flex justify-between items-center w-full ">
                    <Typography className="text-xl font-semibold text-textColor font-jost ">
                      {item.firstText}
                    </Typography>
                    <Radio
                      checked={selectedValue === item.id}
                      onChange={() => setSelectedValue(item.id)}
                    />
                  </Box>
                }
                centerItem={
                  <Box className="">
                    <Typography className="text-textColorGray500 text-sm font-medium">
                      {item.secondText}
                    </Typography>
                  </Box>
                }
                endItem={
                  selectedValue === item.id ? (
                    <Box>
                      <Typography className="text-xl font-semibold text-textColor font-jost mb-2 ">
                        {item.splitMethodQA}
                      </Typography>
                      <Box className="pr-6">
                        {item.splitMethodQAOptions?.map((item) => (
                          <RadioGroup key={item.id}>
                            <Box key={item.id} className="mb-3">
                              <Box className="flex gap-4 items-center w-full">
                                <Box className="w-full">
                                  {item.input.radio ? (
                                    <PFMenuItem
                                      onClick={() =>
                                        setSelectedSubValue(item.id)
                                      }
                                      className="p-0"
                                      menuItemClassName="rounded-lg border-solid border-2 border-textColorGray500"
                                      startItem={
                                        <Box className="flex justify-between items-center">
                                          <Typography className="text-xl font-normal text-textColor font-jost">
                                            {item.text}
                                          </Typography>
                                          <Radio
                                            checked={
                                              selectedSubValue === item.id
                                            }
                                            onChange={() =>
                                              setSelectedSubValue(item.id)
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
                                      inputClasses="text-xl font-normal text-textColor font-jost"
                                      className="rounded-xl text-xl  border-textColorGray500 "
                                    />
                                  )}
                                </Box>
                                {item.input.input ? (
                                  <Box className="w-72">
                                    <PFTextField
                                      endIcon={<Box className="text-xl">%</Box>}
                                      type="number"
                                      className="rounded-xl  border-textColorGray500"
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
            className="mt-2 w-full text-base font-jost font-semibold"
            onClick={() => handleNavigation(AuthRoutes.welcome)}
          >
            Continue
          </PFButton>
        </form>
      </Box>
      <Typography className="w-full text-center text-textColorGray500 mt-5">
        <Link
          href={AuthRoutes.paymentMethod}
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-3xl" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};
