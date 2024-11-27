"use client";

import { PFDropdown } from "@/components/PFDropdown";
import {
  PFTextField,
  PFTextFieldProps,
} from "@/components/PFTextField/pfTextField";
import { FormControlLabel, FormGroup, Typography } from "@mui/material";
import React from "react";
import Checkbox from "@mui/material/Checkbox";
import { DAYS_OF_WEEK, TIME_PERIODS } from "@/constants";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { PFButton } from "@/components/PFButton";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { setRole } from "@/utils/utils";

const DeliveryDetails = () => {
  const { handleNavigation } = usePush();

  const stateOptions = [
    {
      name: "Abuja",
      value: "Abuja",
    },
  ];

  const countryOptions = [
    {
      name: "Nigeria",
      value: "Nigeria",
    },
  ];

  const stateTextFieldProps: PFTextFieldProps = {
    placeholder: "State",
    className: "h-8 text-sm",
    inputClasses: "h-8 text-sm",
  };

  const countryTextFieldProps: PFTextFieldProps = {
    placeholder: "Nigeria",
    className: "h-8 text-sm",
    inputClasses: "h-8 text-sm",
  };

  const goToDashboard = () => {
    setRole("admin")
    handleNavigation(DashboardRoutes.root)};

  return (
    <div className="flex flex-col gap-y-4 h-[calc(100vh-160px)] overflow-y-auto">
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
        />
        <div className="flex flex-row gap-x-4">
          <PFDropdown
            options={stateOptions}
            isForm
            textFieldProps={stateTextFieldProps}
          />
          <PFDropdown
            options={countryOptions}
            isForm
            textFieldProps={countryTextFieldProps}
          />
        </div>
      </div>
      <div className="flex flex-col gap-y-3">
        <div className="flex flex-col gap-y-2">
          <Typography className="font-semibold">Delivery frequency</Typography>
          <FormGroup className="flex flex-col !h-[150px] flex-wrap">
            {DAYS_OF_WEEK.map((item, index) => (
              <FormControlLabel
                key={item}
                className="width-[47%] text-textColorGray900"
                control={<Checkbox defaultChecked={index === 0} />}
                label={item}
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
                key={item}
                className="width-[47%] text-textColorGray900"
                control={<Checkbox defaultChecked={index === 0} />}
                label={item}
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
      <PFButton className="mt-4 !min-h-7" onClick={goToDashboard}>
        Proceed to Dashboard
      </PFButton>
      <div className="flex flex-row items-center justify-between text-sm mt-4 font-medium">
        <Link
          href={AuthRoutes.reviewPantry}
          className="flex flex-row items-center justify-center"
        >
          <KeyboardBackspaceIcon className="mr-2 text-sm font-medium" />
          Back
        </Link>
      </div>
    </div>
  );
};

export default DeliveryDetails;
