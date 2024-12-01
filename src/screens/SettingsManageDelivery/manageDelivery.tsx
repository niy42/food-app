/* eslint-disable @typescript-eslint/no-unused-expressions */
"use client";
import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Box, Typography } from "@mui/material";
import DoneIcon from "@mui/icons-material/Done";
import React, { useState } from "react";
import { PFDropdown } from "@/components/PFDropdown";
import styles from "@/screens/DashboardTeams/dashboardGlobal.module.css";
import countries from "@/assets/json/countryCodes.json";
import states from "@/assets/json/nigeriaState.json";
import CountryFlag from "react-country-flag";
import useUser from "@/utils/useUser";

const ManageDelivery = () => {
  const [selectedValue, setSelectedValue] = useState<{ [key: number]: string }>(
    {}
  );

  const { isAdmin } = useUser();

  const daysOfTheWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const squareMeals = [
    "Breakfast (10am - 12pm)",
    "launch (12pm - 4pm)",
    "Dinner (4pm - 6pm)",
  ];

  const DoubleDropDown = () => {
    const dropdowns = [];
    let horizontalNum;
    let options;
    for (let i = 0; i < 2; i++) {
      i === 0 ? (horizontalNum = 100) : (horizontalNum = -100);

      i === 0
        ? (options = [
            ...states.map((arrayValue, index) => ({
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
        : (options = countries.map((country, index) => ({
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
            value: selectedValue[i],
            inputClasses: "text-base text-textColor",
          }}
          maxHeight={330}
          dialogWidth={380}
          offset={{ vertical: -10, horizontal: horizontalNum }}
          itemClassName={`${styles.removePaddingSec}`}
          dialogBodyClassName={`${styles.noScrollBar}`}
          hasSearch
          options={options}
        />
      );
    }

    return <div className="flex flex-row gap-x-3">{dropdowns}</div>;
  };

  return (
    <div className="bg-white h-full w-full rounded-2xl p-4">
      <div className="flex flex-col gap-y-1">
        <Typography className="!font-cormorant font-semibold">
          Profile
        </Typography>
        <Typography className="text-xs text-textColorGray500">
          Make edits to your profile
        </Typography>
      </div>
      <div className="mt-8">
        <form>
          {isAdmin && <div className="mt-8 w-[380px] flex flex-col gap-y-2">
            <PFTextField
              defaultValue={"23, Obafemi Awolowo Street, Maitama,"}
              inputClasses="text-base text-textColor"
            />
            <div>
              <DoubleDropDown />
            </div>
          </div>}

          <div className="grid grid-cols-2 mt-4">
            <div>
              <Typography className="!font-cormorant font-semibold">
                Delivery Frequency
              </Typography>
              <div className="grid grid-cols-2 mt-4 gap-3">
                {daysOfTheWeek.map((days, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <input type="checkbox" />
                    <span className="text-sm text-textColorGray900 font-jost">
                      {days}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Typography className="!font-cormorant font-semibold">
                Delivery Window
              </Typography>
              <div className="grid grid-cols-1 mt-4 gap-3">
                {squareMeals.map((squareMeal, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <input type="checkbox" />
                    <span className="text-sm text-textColorGray900 font-jost">
                      {squareMeal}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <PFButton className="mt-8 !h-10 w-[145px]">Save changes</PFButton>
        </form>
      </div>
    </div>
  );
};

export default ManageDelivery;
