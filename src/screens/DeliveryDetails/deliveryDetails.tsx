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
      <div className="mt-2 border border-solid overflow-y-auto border-otpBorder rounded py-3 px-4 w-full sm:w-full">
        <Typography className="text-xs md:text-sm text-textColorGray500">
          Manage Delivery Schedule & Time Frequency
        </Typography>
        <div className="my-4 flex flex-col gap-4">
          {selectedDeliveries?.map((selectedDelivery, index) => (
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
            className="flex flex-row gap-x-2 items-center p-2 rounded border border-solid border-orange cursor-pointer"
          >
            <Typography className="text-xs text-textColorGray500">
              Add delivery
            </Typography>
            <AddIcon />
          </div>
        </div>
      </div>
      {/* Button container for larger screens */}
      <Box
        className="flex flex-row justify-between items-center w-full mt-4 sm:hidden"
        sx={{
          position: "sticky",
          bottom: 16,
          backgroundColor: "",
          zIndex: 10,
          padding: "0 16px",
        }}
      >
        <Link
          href={AuthRoutes.reviewPantry}
          className="flex flex-row items-center text-sm font-medium text-textColorGray500 hover:text-black"
          aria-label="Go back to pantry review"
        >
          <KeyboardBackspaceIcon className="mr-2" />
          Back
        </Link>
        <button
          className="text-sm font-medium text-textColorGray500 hover:text-black"
          onClick={handleSkip}
          aria-label="Skip delivery details"
        >
          Skip
        </button>
      </Box>
      <PFButton
        className="mt-4 !bg-orange hidden md:flex !min-h-7 !text-white !text-sm !font-medium !px-4 !py-2 !rounded-full"
        onClick={goToDashboard}
        loading={isLoading}
        disabled={selectedDeliveries?.length < 1 || address === ""}
      >
        Save & Proceed to Dashboard
      </PFButton>
      {/* Button container for mobile screens */}
      <Box
        className="flex md:hidden flex-row justify-between items-center w-full px-10 pb-4"
        sx={{
          position: "fixed",
          bottom: 16,
          left: 0,
          right: 0,
          backgroundColor: "",
          zIndex: 10,
          paddingBottom: "8px",
          boxSizing: "border-box",
        }}
      >
        <Link
          href={AuthRoutes.reviewPantry}
          className="flex flex-row items-center text-sm font-medium text-[#4F4F4F] hover:text-black"
          aria-label="Go back to pantry review"
        >
          <KeyboardBackspaceIcon className="mr-1 text-[#4F4F4F]" />
          Back
        </Link>
        <PFButton
          className="!min-h-7 !bg-orange !text-white !text-sm !font-medium !px-4 !py-2 !rounded-full ml-auto"
          onClick={goToDashboard}
          loading={isLoading}
          disabled={selectedDeliveries?.length < 1 || address === ""}
        >
          Go to Dashboard
        </PFButton>
      </Box>
    </div>
  );
};

export default DeliveryDetails;
