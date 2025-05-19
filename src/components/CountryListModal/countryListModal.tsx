/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import CountryFlag from "react-country-flag";

import { Box, TextFieldProps, Typography } from "@mui/material";

import countries from "@/assets/json/countryCodes.json";
import { DropdownProps, PFDropdown } from "../PFDropdown";
import Check from "@/assets/svg/check.svg";

// import './countryListModal.css';

interface CountryListModalProps extends Omit<DropdownProps, "options"> {
  title?: string;
  flagWidth?: string;
  flagHeight?: string;
  showFlag?: boolean;
  showDial?: boolean;
  showName?: boolean;
  startClassName?: string;
  centerClassName?: string;
  itemClassName?: string;
  endClassName?: string;
  textFieldProps?: TextFieldProps;
  label?: string;
  variant?: "filled" | "outlined" | "standard";
  dialogWidth2?: number;
  value?: any;
  dialogPosition?: {
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
  };
}

export const CountryListModal: React.FC<CountryListModalProps> = ({
  showFlag,
  showDial,
  showName = false,
  flagWidth,
  flagHeight,
  textFieldProps,
  label,
  value,
  ...props
}) => {
  const defaultValue = {
    name: "+234",
    value: "NG",
    component: (
      <Box className="flex gap-3 sm:w-[400px]">
        <CountryFlag
          countryCode="NG"
          svg
          style={{
            width: flagWidth || "1.5em",
            height: flagHeight || "1.5em",
          }}
        />

        <Typography>+234</Typography>
      </Box>
    ),
    endIcon: <span />,
  };

  return (
    <PFDropdown
      {...props}
      isForm
      hasSearch
      searchPlaceholder="Search by country name"
      minWidth={400}
      maxHeight={420}
      options={countries.map((country) => ({
        name: `${showDial ? country.dial : ""} ${showName ? country.name : ""}`,
        component: (
          <Box className="flex gap-3">
            {showFlag && (
              <CountryFlag
                countryCode={country.code}
                svg
                style={{
                  width: flagWidth || "1.5em",
                  height: flagHeight || "1.5em",
                }}
              />
            )}
            <Typography>
              {showDial && ` (${country.dial})`} {showName ? country.name : ""}
            </Typography>
          </Box>
        ),
        value: country?.code,
        endIcon: value?.value === country?.code ? <Check /> : <span />,
      }))}
      value={defaultValue}
      textFieldProps={{
        label,
        labelOnTop: true,
        ...textFieldProps,
      }}
      onSelect={props.onSelect}
      dialogClassName={props.dialogClassName}
      dialogWidth2={props.dialogWidth2}
    />
  );
};
