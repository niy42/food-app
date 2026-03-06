/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFButton } from "@/components/PFButton";
import { Box, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React from "react";
import { AuthRoutes } from "@/routes/auth.routes";
import { CountryListModal } from "@/components/CountryListModal";
import useProfileSetup from "./hooks/useProfileSetup";
import { BDTextField } from "@/components/FormFields/BDTextField";
import Image from "next/image";
import { appendQueryParams } from "@/utils/utils";
import { PFDropdown } from "@/components/PFDropdown";
import BizLogo from "@/assets/svg/companyBuilding.svg";
import CircularProgress from "@mui/material/CircularProgress";
import DP from "@/assets/image/user-default.png";
import { Controller } from "react-hook-form";
import PhoneInput from "react-phone-input-2";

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
    onSelect,
    fileInputRef,
    formInstance,
    bizLogo,
    onSubmit,
    role,
    userTextFieldProps,
    rolesTextFieldProps,
    rolesAlignDialog,
    isImageLoading,
    defaultValue,
    rolesOptions,
  } = useProfileSetup();

  const { handleSubmit, control } = formInstance;

  return (
    <div className="overflow-y-auto h-[calc(100vh-200px)]">
      <Typography className="!font-cormorant text-2xl font-bold">
        Profile setup
      </Typography>
      <Typography className="font-medium text-xs text-textColorGray500 mt-2">
        {role && role === "employee"
          ? "Get yourself looking good for some nice meal"
          : "Fill in the fields to get your company profile looking great."}{" "}
        <br />
      </Typography>
      <Box className="mt-8">
        <Box className="flex gap-4 font-jost ">
          {isImageLoading ? (
            <CircularProgress className="text-textColor" size={24} />
          ) : bizLogo ? (
            <Image
              src={bizLogo}
              alt="company-logo"
              className="w-11 h-11 rounded-full"
              width={44}
              height={44}
            />
          ) : (
            <>
              {role && role === "employee" ? (
                <Image
                  src={DP}
                  alt="employee-profile"
                  className="w-11 h-11 rounded-full"
                  width={44}
                  height={44}
                />
              ) : (
                <BizLogo className="h-11 w-11" />
              )}
            </>
          )}
          <Box className="flex flex-col gap-x-1">
            <Typography className="font-semibold">
              Upload your{" "}
              {role && role === "employee" ? "profile picture" : "company logo"}
            </Typography>
            <span className="text-textColorGray500 text-xs font-normal ">
              Max size should be 5MB
            </span>
            <div className="flex items-center justify-start mt-2">
              <button
                onClick={handleUploadClick}
                className="px-[10px] py-1 border border-gray-300 rounded-full text-gray-700 text-xs font-semibold shadow-sm bg-white hover:bg-gray-100 focus:outline-none"
              >
                {bizLogo ? "Change profile picture" : "Upload profile picture"}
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
        <Box className="flex gap-4 sm:flex-col">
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
        {role && role === "employee" ? (
          <div className="flex flex-row gap-x-3">
            <BDTextField
              name="phone_no"
              type="number"
              control={control}
              className="rounded-full"
              placeholder="Phone number"
              startAdornmentComponent={
                <CountryListModal
                  isForm
                  showDial
                  showFlag
                  alignDialog={alignDialog}
                  searchPlaceholder="Search by country name"
                  textFieldProps={userTextFieldProps}
                  onSelect={onSelect}
                  value={selectedCountry}
                  offset={offset}
                  dialogBodyClassName="!h-[300px]"
                />
              }
            />
            <PFDropdown
              isForm
              hasSearch
              options={rolesOptions}
              textFieldProps={rolesTextFieldProps}
              alignDialog={rolesAlignDialog}
              dialogWidth={364}
              searchPlaceholder="Search role name"
              value={defaultValue}
              itemTextClassName="font-medium text-xs text-textSecondaryGrey"
            />
          </div>
        ) : (
          <>
            <BDTextField
              name="business_name"
              control={control}
              className="rounded-full"
              placeholder="Company name"
            />

            <Controller
              name="phone_no"
              control={control}
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <Box>
                  <PhoneInput
                    country="ng"
                    value={value}
                    placeholder="Company phone number"
                    onChange={(e) => {
                      onChange("+" + e);
                    }}
                    // onlyCountries={["ng"]}
                    containerStyle={{ height: "35px" }}
                    inputStyle={{ flex: 1, width: "100%", height: "35px" }}
                    inputProps={{
                      name: "phone",
                      required: true,
                    }}
                    enableAreaCodes
                    countryCodeEditable={false}
                    defaultErrorMessage={error?.message}
                  />
                  {error?.message && (
                    <div className="text-[12px] text-[#dd1717]">
                      {error?.message}
                    </div>
                  )}
                </Box>
              )}
            />
          </>
        )}

        <PFButton
          className="mt-2 w-full font-semibold"
          type="submit"
          loading={isLoading}
        >
          {role && role === "employee" ? "Proceed to Dashboard" : "Continue"}
        </PFButton>
      </form>
      <Typography className="w-full text-center text-textColorGray500 mt-6 text-xs">
        <Link
          href={appendQueryParams(AuthRoutes.verifyEmail, { role })}
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-xs" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};
