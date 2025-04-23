/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFDropdown } from "@/components/PFDropdown";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, Radio, Typography } from "@mui/material";
import React from "react";
import { TIME_PERIODS } from "@/constants";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { PFButton } from "@/components/PFButton";
import { AuthRoutes } from "@/routes/auth.routes";
import { useDeliveryDetails } from "./hooks/useDeliveryDetails";
import ChevronUp from "@/assets/svg/chevron-up.svg";
import ChevronDown from "@/assets/svg/dropdown-chevron-down.svg";
import CalendarIcon from "@/assets/svg/calendar.svg";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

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
    daysOfTheWeek,
    handleOpenFrequency,
    handlePayNow,
    handlePayLater,
    shouldPayNow,
    toggleCalendarOpen,
    isCalendarOpen,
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
      <div className="border border-solid border-otpBorder rounded py-3 px-4">
        <Typography className="font-medium">
          Manage Delivery Schedule
        </Typography>
        <div className="w-full flex flex-row gap-x-2 text-sm text-textColorGray500 mt-4">
          <div className="flex-1 flex flex-row gap-x-2 items-center p-2 rounded border border-solid border-textInitialGrey">
            <Radio
              value="deliverNow"
              name="radio-buttons"
              className="text-xs !p-0"
              size="small"
              sx={{
                color: "#667085",
                "&.Mui-checked": {
                  color: "#F18313",
                },
              }}
              checked={shouldPayNow === true}
              onChange={handlePayNow}
            />
            <Typography className="text-xs text-textColorGray500">
              Deliver as soon as possible
            </Typography>
          </div>
          <div className="flex-1 flex flex-row gap-x-2 items-center p-2 rounded border border-solid border-textInitialGrey">
            <Radio
              value="deliverLater"
              name="radio-buttons"
              className="text-xs !p-0"
              size="small"
              sx={{
                color: "#667085",
                "&.Mui-checked": {
                  color: "#F18313",
                },
              }}
              checked={shouldPayNow === false}
              onChange={handlePayLater}
            />
            <Typography className="text-xs text-textColorGray500">
              Schedule for later date
            </Typography>
          </div>
        </div>

        {shouldPayNow === true && (
          <div className="flex flex-col mt-5 gap-y-5">
            <Typography className="font-medium text-sm">
              Select a Time frequency
            </Typography>
            <div className="flex flex-col gap-y-2">
              {daysOfTheWeek.map((item, index) => (
                <div
                  className="border border-solid border-otpBorder rounded-lg px-3 py-2"
                  key={index}
                >
                  <button
                    className="w-full flex flex-row items-center justify-between"
                    type="button"
                    onClick={() => handleOpenFrequency(item)}
                  >
                    <Typography className="text-sm">{item.name}</Typography>
                    {item.isOpen ? <ChevronUp /> : <ChevronDown />}
                  </button>
                  {item.isOpen && (
                    <div className="grid grid-cols-1 mt-4 gap-3">
                      {TIME_PERIODS.map((squareMeal, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <Radio
                            // checked={squareMeal.value === item.period}
                            // onChange={() =>
                            //   handlePeriodChange(item, squareMeal)
                            // }
                            className="!p-0"
                            size="small"
                            sx={{
                              color: "#D0D5DD",
                              "&.Mui-checked": {
                                color: "#F18313",
                              },
                            }}
                          />
                          <span className="text-sm text-textColorGray900 font-jost">
                            {squareMeal.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {shouldPayNow === false && (
          <div className="flex flex-col mt-5 gap-y-5">
            <Typography className="font-medium text-sm">
              Select Delivery Date
            </Typography>
            <button
              className="flex flex-row items-center justify-between border border-solid border-otpBorder rounded-lg px-3 py-2"
              onClick={toggleCalendarOpen}
              type="button"
            >
              <Typography className="text-sm text-textColorGray500">
                mm/dd/yy
              </Typography>
              <CalendarIcon />
            </button>
            {isCalendarOpen && (
              <div className="w-[80%]">
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateCalendar
                    sx={{
                      color: "#2E0352",
                      borderRadius: "8px",
                      border: "1px solid #D0D5DD",
                      marginX: "0px",
                      width: "100%",
                      ".MuiPickersToolbar-root": {
                        display: "none",
                      },
                      ".MuiPickersCalendarHeader-root": {
                        marginX: "0px",
                      },
                      ".MuiPickersDay-root": {
                        borderRadius: "10px",
                        color: "#2e0352",
                        border: "1px solid #F2F4F7",
                      },
                    }}
                  />
                </LocalizationProvider>
                <div className="flex flex-row items-center justify-between mt-2 border border-solid border-otpBorder rounded-lg px-2 py-4">
                  <Typography className="text-xs text-textColorGray500 mt-2">
                    Selected: Jul 3
                  </Typography>
                  <PFButton>Confirm</PFButton>
                </div>
              </div>
            )}
          </div>
        )}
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
