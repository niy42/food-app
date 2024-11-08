/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFButton } from "@/components/PFButton";
import CompanyLogoIcon from "@/assets/svg/companyLogo.svg";
import { Box, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React, { useRef, useState } from "react";
import {
  PFTextField,
  PFTextFieldProps,
} from "@/components/PFTextField/pfTextField";
import { usePush } from "@/utils/usePush";
import { AuthRoutes } from "@/routes/auth.routes";
import { CountryListModal } from "@/components/CountryListModal";
import countries from "@/assets/json/countryCodes.json";

export interface CountryProps {
  name: string;
  value: string;
}

export const ProfileSetup = () => {
  const { handleNavigation } = usePush();

  const fileInputRef = useRef<any | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<CountryProps>({
    name: `${countries[0].dial}} `,
    value: countries[0].code,
  });

  const handleUploadClick = () => {
    fileInputRef?.current?.click?.();
  };

  const handleImageChange = (event: any) => {
    const file = event.target.files[0];
    if (file) {
      console.log("File selected:", file);
    }
  };

  const alignDialog: { vertical: "top"; horizontal: "center" } = {
    vertical: "top",
    horizontal: "center",
  };

  const offset: any = {
    horizontal: 100,
    vertical: -50,
  };

  const textFieldProps: PFTextFieldProps = {
    className: "w-[80px] !border-0 text-xs !border-b-0",
    inputClasses: "!border-b-0",
    variant: "standard",
  };

  const onSelect = (value: any, option: any) => {
    setSelectedCountry({ name: option.name, value: option.value });
  };

  return (
    <div className="overflow-y-auto h-[calc(100vh-200px)]">
      <Typography className="!font-cormorant text-2xl font-bold">
        Profile setup
      </Typography>
      <Typography className="font-medium text-xs text-textColorGray500 mt-2">
        Fill in the fields to get your company profile looking great. <br />
      </Typography>
      <Box className="mt-8">
        <Box className="flex gap-4 font-jost ">
          <CompanyLogoIcon className="w-11 h-11" />
          <Box className="flex flex-col gap-x-1">
            <Typography className="text-textColorGray900 font-semibold">
              Upload your company logo
            </Typography>
            <span className="text-textColorGray500 text-xs font-normal ">
              Max size should be 5MB
            </span>
            <div className="flex items-center justify-start mt-2">
              <button
                onClick={handleUploadClick}
                className="px-[10px] py-1 border border-gray-300 rounded-full text-gray-700 text-xs font-semibold shadow-sm bg-white hover:bg-gray-100 focus:outline-none"
              >
                Upload logo
              </button>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageChange}
                style={{ display: "none" }}
              />
            </div>
          </Box>
        </Box>
      </Box>
      <form className="mt-8 flex flex-col gap-y-4">
        <Box className="flex gap-4">
          <PFTextField className="rounded-full" placeholder="First Name" />
          <PFTextField className="rounded-full" placeholder="Last Name" />
        </Box>
        <PFTextField className="rounded-full" placeholder="Company name" />
        <PFTextField
          className="rounded-full"
          placeholder="Company phone number"
          startAdornmentComponent={
            <CountryListModal
              isForm
              showDial
              showFlag
              alignDialog={alignDialog}
              searchPlaceholder="Search by country name"
              textFieldProps={textFieldProps}
              onSelect={onSelect}
              value={selectedCountry}
              offset={offset}
              dialogBodyClassName="!h-[300px]"
            />
          }
        />

        <PFButton
          className="mt-2 w-full font-semibold"
          onClick={() => handleNavigation(AuthRoutes.inviteMembers)}
        >
          Continue
        </PFButton>
      </form>
      <Typography className="w-full text-center text-textColorGray500 mt-6 text-xs">
        <Link
          href={AuthRoutes.verifyEmail}
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-xs" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};
