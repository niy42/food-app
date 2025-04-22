/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
"use client";
import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, Checkbox, Radio, Typography } from "@mui/material";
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

const ManageDelivery = () => {
  const { isAdmin, business, setReduxUserBusiness } = useUser();
  const [selectedValue, setSelectedValue] = useState<{ [key: number]: string }>(
    {}
  );
  const [isLoading, setIsLoading] = useState(false);
  const [address, setAddress] = useState(business?.address || "");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");

  const { errorToast, successToast } = useToast();

  const [daysOfTheWeek, setDaysOfTheWeek] = useState(
    DAYS_OF_WEEK.map((item) => ({
      ...item,
      selected: false,
      isOpen: false,
    }))
  );

  const [squareMeals, setSquareMeals] = useState(
    TIME_PERIODS.map((item) => ({
      ...item,
      selected: false,
    }))
  );

  console.log(daysOfTheWeek);
  console.log(squareMeals);

  const handleSelect = (i: number, option: any) => {
    i === 0 ? setState(option.name) : setCountry(option.name);
  };

  const handleChange = (e: any, day: any) => {
    setDaysOfTheWeek(
      daysOfTheWeek.map((item) => ({
        ...item,
        selected: item.value == day.value ? !day.selected : item.selected,
      }))
    );
  };

  const handlePeriodChange = (e: any, period: any) => {
    setDaysOfTheWeek(
      daysOfTheWeek.map((item) => ({
        ...item,
        period: item.value == e.value ? period.value : item.period,
      }))
    );
  };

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

          <div className="w-[380px] sm:w-full flex flex-col gap-y-3 sm:gap-y-2 mt-4">
            <div>
              <Typography className="!font-cormorant font-semibold">
                Delivery Frequency
              </Typography>
              <div className="grid grid-cols-2 sm:flex sm:flex-col mt-4 gap-3 w-[70%] border border-solid border-otpBorder rounded-lg p-3">
                {daysOfTheWeek.map((days, index) => (
                  <div key={index} className="flex items-center gap-1">
                    <Checkbox
                      checked={days.selected}
                      onChange={(e: any) => handleChange(e, days)}
                      inputProps={{ "aria-label": "controlled" }}
                      size="small"
                      sx={{
                        color: "#F18313",
                        "&.Mui-checked": {
                          color: "#F18313",
                        },
                        padding: '4px',
                      }}
                    />
                    <span className="text-sm text-textColorGray900 font-jost">
                      {days.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              {!!daysOfTheWeek.filter((item) => item.selected).length ? (
                <div className="flex flex-col gap-y-2">
                  {daysOfTheWeek
                    .filter((item) => item.selected)
                    .map((item, index) => (
                      <div
                        className="border border-solid border-otpBorder rounded-lg px-3 py-2"
                        key={index}
                      >
                        <button
                          className="w-full flex flex-row items-center justify-between"
                          type="button"
                          onClick={() => handleOpenFrequency(item)}
                        >
                          <Typography className="text-sm">
                            {item.name}
                          </Typography>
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
                                  checked={squareMeal.value === item.period}
                                  onChange={() =>
                                    handlePeriodChange(item, squareMeal)
                                  }
                                  size="small"
                                  sx={{
                                    color: "#F18313",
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
              ) : null}
            </div>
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
