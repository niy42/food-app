/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFButton } from "@/components/PFButton";
import CompanyLogoIcon from "@/assets/svg/companyLogo.svg";
import { Box, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React from "react";
import { AuthRoutes } from "@/routes/auth.routes";
import { CountryListModal } from "@/components/CountryListModal";
import useProfileSetup from "./hooks/useProfileSetup";
import { BDTextField } from "@/components/FormFields/BDTextField";
import Image from "next/image";

export interface CountryProps {
  name: string;
  value: string;
}

export const ProfileSetup = () => {
  const {
    selectedCountry,
    isLoading,
    handleImageChange,
    handleUploadClick,
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    fileInputRef,
    formInstance,
    bizLogo,
    onSubmit,
  } = useProfileSetup();

  const { handleSubmit, control } = formInstance;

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
          {bizLogo ? (
            <Image
              src={bizLogo}
              alt="company-logo"
              className="w-11 h-11 rounded-full"
              width={44}
              height={44}
            />
          ) : (
            <CompanyLogoIcon className="w-11 h-11" />
          )}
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
      <form
        className="mt-8 flex flex-col gap-y-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Box className="flex gap-4">
          <BDTextField
            name="first_name"
            control={control}
            className="rounded-full"
            placeholder="First Name"
          />
          <BDTextField
            name="last_name"
            control={control}
            className="rounded-full"
            placeholder="Last Name"
          />
        </Box>
        <BDTextField
          name="business_name"
          control={control}
          className="rounded-full"
          placeholder="Company name"
        />
        <BDTextField
          name="phone_no"
          type="number"
          control={control}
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
          type="submit"
          loading={isLoading}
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
