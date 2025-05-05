/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFDropdown } from "@/components/PFDropdown";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, Typography } from "@mui/material";
import React from "react";
// import { TIME_PERIODS } from "@/constants";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { PFButton } from "@/components/PFButton";
import { AuthRoutes } from "@/routes/auth.routes";
import { useDeliveryDetails } from "./hooks/useDeliveryDetails";
// import ChevronUp from "@/assets/svg/chevron-up.svg";
// import ChevronDown from "@/assets/svg/dropdown-chevron-down.svg";
// import CalendarIcon from "@/assets/svg/calendar.svg";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DeliveryOptionCard } from "@/components/DeliveryOptionCard";
import AddIcon from "@/assets/svg/Add-icon.svg";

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
    isLoading,
    handleSkip,
    days,
    period,
    address,
    selectedDeliveries,
    setSelectedDeliveries,
  } = useDeliveryDetails();

  function addNewLine() {
    const schedules = [
      ...selectedDeliveries,
      { weekDay: "", deliveryTime: "" },
    ];

    setSelectedDeliveries(schedules);
  }

  function handleRemoveRow(rowIndex: number) {
    const allSchedule = [...selectedDeliveries];

    delete allSchedule[rowIndex];
    setSelectedDeliveries(allSchedule.filter((item) => item));
  }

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
      <div className="mt-8 border border-solid border-otpBorder rounded py-3 px-4 w-[380px] sm:w-full">
        <Typography className="font-medium">
          Manage Delivery Schedule & Time Frequency
        </Typography>

        <div className="my-4 flex flex-col gap-4">
          {selectedDeliveries.map((selectedDelivery, index) => (
            <DeliveryOptionCard
              selectedDeliveries={selectedDeliveries}
              selectedWeekDay={selectedDelivery?.weekDay}
              deliverySchedules={selectedDelivery?.deliveryTime}
              onSelectDay={(selected) => {
                const filterItems = selectedDeliveries?.filter(
                  (item) => item?.weekDay && item?.weekDay !== selected
                );
                setSelectedDeliveries([
                  ...filterItems,
                  {
                    weekDay: selected,
                    deliveryTime: "",
                  },
                ]);
              }}
              onSelectDeliverySchedule={(selected) => {
                const filterItems = selectedDeliveries?.filter(
                  (item) => item?.weekDay !== selectedDelivery?.weekDay
                );
                setSelectedDeliveries([
                  ...filterItems,
                  {
                    weekDay: selectedDelivery?.weekDay,
                    deliveryTime: selected,
                  },
                ]);
              }}
              key={index}
              onRemoveRow={() => handleRemoveRow(index)}
            />
          ))}
        </div>
        <div className="w-full flex text-sm text-textColorGray500 mt-4">
          <div
            onClick={addNewLine}
            className="flex flex-row gap-x-2 items-center p-2 rounded border border-solid border-textInitialGrey cursor-pointer"
          >
            <Typography className="text-xs text-textColorGray500">
              Add delivery
            </Typography>
            <AddIcon />
          </div>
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
          disabled={days.length < 1 || period.length < 1 || address === ""}
        >
          Go to Dashboard
        </PFButton>
      </div>
    </div>
  );
};

export default DeliveryDetails;
