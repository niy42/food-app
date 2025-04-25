/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
"use client";
import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, Radio, Typography } from "@mui/material";
import DoneIcon from "@mui/icons-material/Done";
import React, { useEffect, useState } from "react";
import { PFDropdown } from "@/components/PFDropdown";
import styles from "@/screens/DashboardTeams/dashboardGlobal.module.css";
import countries from "@/assets/json/countryCodes.json";
import states from "@/assets/json/nigeriaState.json";
import CountryFlag from "react-country-flag";
import useUser from "@/utils/useUser";
import { DAYS_OF_WEEK, TIME_PERIODS } from "@/constants";
import { deliverySettings } from "@/service/business.service";
import { useToast } from "@/utils/useToast";
import ChevronUp from "@/assets/svg/chevron-up.svg";
import ChevronDown from "@/assets/svg/dropdown-chevron-down.svg";
import CalendarIcon from "@/assets/svg/calendar.svg";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

const ManageDelivery = () => {
  const { isAdmin, business, setReduxUserBusiness } = useUser();
  const [selectedValue, setSelectedValue] = useState<{ [key: number]: string }>(
    {}
  );
  const [isLoading, setIsLoading] = useState(false);
  const [address, setAddress] = useState(business?.address || "");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [shouldPayNow, setShouldPayNow] = useState<boolean | null>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const { errorToast, successToast } = useToast();

  const [daysOfTheWeek, setDaysOfTheWeek] = useState(
    DAYS_OF_WEEK.map((item) => ({
      ...item,
      selected: false,
      isOpen: false,
    }))
  );

  const toggleCalendarOpen = () => {
    setIsCalendarOpen(!isCalendarOpen);
  };

  const [squareMeals, setSquareMeals] = useState(
    TIME_PERIODS.map((item) => ({
      ...item,
      selected: false,
    }))
  );

  const handlePayNow = () => {
    setShouldPayNow(true);
  };

  const handlePayLater = () => {
    setShouldPayNow(false);
  };

  const handleSelect = (i: number, option: any) => {
    i === 0 ? setState(option.name) : setCountry(option.name);
  };

  // const handleChange = (e: any, day: any) => {
  //   setDaysOfTheWeek(
  //     daysOfTheWeek.map((item) => ({
  //       ...item,
  //       selected: item.value == day.value ? !day.selected : item.selected,
  //     }))
  //   );
  // };

  // const handlePeriodChange = (e: any, period: any) => {
  //   setDaysOfTheWeek(
  //     daysOfTheWeek.map((item) => ({
  //       ...item,
  //       period: item.value == e.value ? period.value : item.period,
  //     }))
  //   );
  // };

  const handleOpenFrequency = (clickedItem: any) => {
    setDaysOfTheWeek(
      daysOfTheWeek.map((item) => {
        if (clickedItem.value === item.value) {
          return {
            ...item,
            isOpen: !item.isOpen,
          };
        }
        return item;
      })
    );
  };

  const handleUpdateDelivery = async () => {
    if (state === "" || country === "") {
      return errorToast("Select a state or country");
    }
    if (address === "") {
      return errorToast("Enter your address");
    }
    setIsLoading(true);
    try {
      const reqData = {
        address,
        state,
        country,
        delivery_frequency: daysOfTheWeek
          .filter((item) => item.selected)
          .map((item) => item.value),
        delivery_window: squareMeals
          .filter((item) => item.selected)
          .map((item) => item.value),
      };
      const { data } = await deliverySettings(reqData);
      setReduxUserBusiness(data);
      successToast("Delivery details changed successfully!");
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    setDaysOfTheWeek(
      daysOfTheWeek.map((item) => ({
        ...item,
        selected: (business?.delivery_frequency || []).includes(item.value),
      }))
    );
    setSquareMeals(
      squareMeals.map((item) => ({
        ...item,
        selected: (business?.delivery_window || []).includes(item.value),
      }))
    );
    setAddress(business?.address || "");
    setCountry(business?.country || "");
    setState(business?.state || "");
  }, []);

  const DoubleDropDown = () => {
    const dropdowns = [];
    let horizontalNum;
    let options;
    for (let i = 0; i < 2; i++) {
      i === 0 ? (horizontalNum = 100) : (horizontalNum = -100);

      i === 0
        ? (options = [
            ...states
              .filter(
                (item) =>
                  item.name === "Lagos" ||
                  item.name === "Abuja" ||
                  item.name === "Ibadan"
              )
              .map((arrayValue, index) => ({
                value: index,
                name: arrayValue.name,
                component: (
                  <div
                    key={index}
                    onClick={() => {
                      setSelectedValue((prevState) => ({
                        ...prevState,
                        [i]: arrayValue.name,
                      }));
                    }}
                  >
                    <span>{arrayValue.name}</span>
                  </div>
                ),
                endIcon:
                  selectedValue[i] === arrayValue.name ? (
                    <DoneIcon className="text-sm" />
                  ) : (
                    <span />
                  ),
              })),
          ])
        : (options = countries
            .filter((item) => item.dial === "+234")
            .map((country, index) => ({
              value: Number(country?.code),
              name: country.name,
              component: (
                <Box
                  key={index}
                  onClick={() => {
                    setSelectedValue((prevState) => ({
                      ...prevState,
                      [i]: country.name,
                    }));
                  }}
                  className={`${styles.noScrollBar} flex gap-3 py-1 `}
                >
                  <CountryFlag
                    className="rounded-full object-cover"
                    countryCode={country.code}
                    svg
                    style={{
                      width: "1.5em",
                      height: "1.5em",
                    }}
                  />

                  <Typography>{country.name}</Typography>
                </Box>
              ),
              endIcon:
                selectedValue[i] === country?.name ? (
                  <DoneIcon className="text-sm" />
                ) : (
                  <span />
                ),
            })));

      dropdowns.push(
        <PFDropdown
          key={i}
          isForm
          textFieldProps={{
            value: i === 0 ? state : country || selectedValue[i],
            inputClasses: "text-base text-textColor",
          }}
          maxHeight={330}
          dialogWidth={380}
          offset={{ vertical: -10, horizontal: horizontalNum }}
          itemClassName={`${styles.removePaddingSec}`}
          dialogBodyClassName={`${styles.noScrollBar}`}
          hasSearch
          options={options}
          onSelect={(value: any, option: any) => handleSelect(i, option)}
          value={i === 0 ? state : country}
        />
      );
    }

    return (
      <div className="flex flex-row gap-x-3 sm:flex-col sm:gap-y-3">
        {dropdowns}
      </div>
    );
  };

  return (
    <div className="bg-white h-[calc(100vh-188px)] overflow-y-auto w-full hide-scrollbar rounded-2xl p-4">
      <div className="flex flex-col gap-y-1">
        <Typography className="!font-cormorant font-semibold">
          Manage delivery
        </Typography>
        <Typography className="text-xs text-textColorGray500">
          Setup your delivery details
        </Typography>
      </div>
      <div className="mt-8">
        <form>
          {isAdmin && (
            <div className="mt-8 w-[380px] sm:w-full flex flex-col gap-y-2">
              <PFTextField
                value={address}
                inputClasses="text-base text-textColor"
                onChange={(e: any) => setAddress(e.target.value)}
              />
              <div>
                <DoubleDropDown />
              </div>
            </div>
          )}

          <div className="mt-8 border border-solid border-otpBorder rounded py-3 px-4 w-[380px] sm:w-full">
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
                            <div
                              key={index}
                              className="flex items-center gap-3"
                            >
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
            className="mt-8 !h-10 w-[145px]"
            loading={isLoading}
            onClick={handleUpdateDelivery}
            disabled={
              address === "" ||
              !daysOfTheWeek.find((item) => !!item.selected) ||
              !squareMeals.find((item) => !!item.selected) ||
              state === "" ||
              country === ""
            }
          >
            Save changes
          </PFButton>
        </form>
      </div>
    </div>
  );
};

export default ManageDelivery;
