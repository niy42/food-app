/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import { PFButton } from "@/components/PFButton";
import { Box, RadioGroup, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import Radio from "@mui/material/Radio";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import Checkbox from "@/assets/svg/Checkbox.svg";
import usePaymentType from "./hooks/usePaymentType";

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
<<<<<<< HEAD
  const [selectedValue, setSelectedValue] = useState(0);
  const [selectedSubValue, setSelectedSubValue] = useState(0);
  const { handleNavigation } = usePush();
  const [percentValue, setPercentValue] = useState<{ [key: number]: string }>(
    {}
  );
=======
  const {
    selectedValue,
    setSelectedValue,
    selectedSubValue,
    firstValue,
    secondValue,
    setFirstValue,
    setSecondValue,
    handleSoloPercentage,
    handlePayment,
    backLink,
  } = usePaymentType();
>>>>>>> dev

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
                        {item.splitMethodQAOptions?.map((item, index) => (
                          <RadioGroup key={item.id}>
                            <Box key={item.id} className="mb-3">
                              <Box className="flex gap-4 items-center w-full">
                                <Box className={item.id === 0 ? "" : "w-full"}>
                                  {item.input.radio ? (
                                    <PFMenuItem
                                      onClick={() =>
                                        handleSoloPercentage(item.id)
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
                                              handleSoloPercentage(item.id)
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
                                      endIcon="%"
                                      type="number"
<<<<<<< HEAD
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
=======
                                      className="rounded-xl border-textColorGray500 text-sm"
                                      value={
                                        index === 0 ? firstValue : secondValue
                                      }
                                      onChange={(e: any) => {
                                        const value = Math.max(
                                          0,
                                          Math.min(
                                            100,
                                            parseInt(e.target.value || "0", 10)
                                          )
                                        );
                                        if (index === 0) {
                                          setFirstValue(
                                            value === 0 ? "" : value
                                          );
                                          setSecondValue(
                                            value === 0 ? "" : 100 - value
                                          );
                                        } else {
                                          setSecondValue(
                                            value === 0 ? "" : value
                                          );
                                          setFirstValue(
                                            value === 0 ? "" : 100 - value
                                          );
                                        }
                                      }}
                                      onInput={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                      ) => {
                                        e.target.value = e.target.value.slice(
                                          0,
                                          2
                                        );
                                      }}
>>>>>>> dev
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
            onClick={handlePayment}
          >
            Continue
          </PFButton>
        </form>
      </Box>
      <Typography className="w-full text-center text-textColorGray500 mt-6 text-sm">
        <Link
          href={backLink}
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-sm" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};
