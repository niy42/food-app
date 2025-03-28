/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFDropdown } from "@/components/PFDropdown";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, FormControlLabel, FormGroup, Typography } from "@mui/material";
import React from "react";
import Checkbox from "@mui/material/Checkbox";
import { DAYS_OF_WEEK, TIME_PERIODS } from "@/constants";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { PFButton } from "@/components/PFButton";
import { AuthRoutes } from "@/routes/auth.routes";
import { useDeliveryDetails } from "./hooks/useDeliveryDetails";

const DeliveryDetails = () => {
  const {
    onSelectState,
    onSelectCountry,
    stateOptions,
    countryOptions,
    stateTextFieldProps,
    countryTextFieldProps,
    goToDashboard,
    setAddress,
    handleDayChange,
    handlePeriodChange,
    isLoading,
    handleSkip,
    days,
    period,
    address,
  } = useDeliveryDetails();

  return (
    <div className="flex flex-col gap-y-4 h-[calc(100vh-160px)] overflow-y-auto hide-scrollbar">
      <div className="flex flex-col gap-y-2">
        <Typography className="text-2xl !font-cormorant font-bold">
          Delivery details
        </Typography>
        <Typography className="text-xs font-medium text-textColorGray500">
          Setup your delivery details
        </Typography>
      </div>
      <div className="flex flex-col gap-y-3">
        <PFTextField
          placeholder="Delivery address"
          className="h-8 text-sm"
          inputClasses="h-8 text-sm"
          onChange={(e: any) => setAddress(e.target.value)}
        />
        <div className="flex flex-row gap-x-4 sm:flex-col sm:gap-y-4">
          <PFDropdown
            options={stateOptions}
            isForm
            textFieldProps={stateTextFieldProps}
            itemTextClassName="text-sm font-medium"
            onSelect={onSelectState}
          />
          <PFDropdown
            options={countryOptions}
            isForm
            textFieldProps={countryTextFieldProps}
            itemTextClassName="text-sm font-medium"
            onSelect={onSelectCountry}
          />
        </div>
      </div>
      <div className="flex flex-col gap-y-3">
        <div className="flex flex-col gap-y-2">
          <Typography className="font-semibold">Delivery frequency</Typography>
          <FormGroup className="flex flex-col !h-[150px] sm:!h-[100px] flex-wrap">
            {" "}
            {/*flex-row*/}
            {DAYS_OF_WEEK.map((item, index) => (
              <FormControlLabel
                key={index}
                className="width-[47%] text-textColorGray900"
                control={
                  <Checkbox
                  checked={!!days.find((d) => d === item.value)}
                    onChange={(e: any) => handleDayChange(e, item.value)}
                  />
                }
                label={item.name}
                sx={{
                  height: "30px",
                  fontSize: "13px",
                  color: "#101828",
                  "& .MuiSvgIcon-root": { fontSize: 24 },
                }}
              />
            ))}
          </FormGroup>
        </div>
        <div className="flex flex-col gap-y-2">
          <Typography className="font-semibold">Delivery window</Typography>
          <FormGroup className="flex flex-col !h-[100px] flex-wrap">
            {TIME_PERIODS.map((item, index) => (
              <FormControlLabel
                key={index}
                className="width-[47%] text-textColorGray900"
                control={
                  <Checkbox
                    checked={!!period.find((p) => p === item.value)}
                    onChange={(e: any) => handlePeriodChange(e, item.value)}
                  />
                }
                label={item.name}
                sx={{
                  height: "30px",
                  fontSize: "13px",
                  color: "#101828",
                  "& .MuiSvgIcon-root": {
                    fontSize: 24,
                  },
                }}
              />
            ))}
          </FormGroup>
        </div>
      </div>
      <PFButton
        className="mt-4 !min-h-7 sm:hidden"
        onClick={goToDashboard}
        loading={isLoading}
        disabled={days.length < 1 || period.length < 1 || address === ""}
      >
        Proceed to Dashboard
      </PFButton>
      <div className="flex flex-row items-center justify-between text-sm mt-4 font-medium">
        <Box className="w-full flex flex-row items-center justify-between">
          <Link
            href={AuthRoutes.reviewPantry}
            className="flex flex-row items-center justify-center"
          >
            <KeyboardBackspaceIcon className="mr-2 text-sm font-medium" />
            Back
          </Link>
          <button
            className="w-full text-right text-textColorGray500 mt-6 text-sm"
            onClick={handleSkip}
          >
            Skip
          </button>
        </Box>
        <PFButton
          className="mt-4 !min-h-7 hidden sm:block"
          onClick={goToDashboard}
          loading={isLoading}
          // disabled={days.length < 1 || period.length < 1 || address === ""}
        >
          Go to Dashboard
        </PFButton>
      </div>
    </div>
  );
};

export default DeliveryDetails;
