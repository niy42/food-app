/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { PFButton } from "@/components/PFButton";
import { CircularProgress, Typography } from "@mui/material";
import React from "react";
import { CountryListModal } from "@/components/CountryListModal";
import useSettingsProfile from "./hooks/useSettingsProfile";
import Image from "next/image";
import { BDTextField } from "@/components/FormFields/BDTextField";
import useUser from "@/utils/useUser";
import BizLogo from "@/assets/svg/companyBuilding.svg";
import DP from "@/assets/image/user-default.png";
import classNames from "classnames";
import { AddressField } from "@/components/AddressField";
import { Controller } from "react-hook-form";

const SettingsProfile = () => {
  const {
    alignDialog,
    offset,
    onSelect,
    textFieldProps,
    selectedCountry,
    business,
    formInstance,
    bizLogo,
    onSubmit,
    isLoading,
    handleUploadClick,
    handleImageChange,
    isImageLoading,
    fileInputRef,
    handleRemoveImage,
    isImageDeletingLoading,
  } = useSettingsProfile();
  const { isAdmin, user } = useUser();
  const { handleSubmit, control } = formInstance;
  const [dialogWidth2, setDialogWidth2] = React.useState<number>(300);
  const [dialogPosition, setDialogPosition] = React.useState<{
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
  }>({
    top: 345,
    left: 45,
    right: 0,
    bottom: 0,
  });
  let imageDesc;

  if (isAdmin) {
    if (bizLogo) {
      imageDesc = "Change logo";
    } else {
      imageDesc = "Upload business logo";
    }
  } else if (bizLogo) {
    imageDesc = "Change profile picture";
  } else {
    imageDesc = "Upload profile picture";
  }

  return (
    <div className="h-full w-full rounded-2xl p-3 bg-white">
      {/* <div className="flex flex-col gap-y-1 p-1">
        <Typography className="!font-cormorant font-semibold">
          Profile
        </Typography>
        <Typography className="text-xs text-textColorGray500">
          Make edits to your profile
        </Typography>
      </div> */}
      <div className="mt-4 sm:w-full w-fit bg-white p-4 rounded-xl shadow-sm">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-row gap-x-3">
            {bizLogo ? (
              <>
                <Image
                  src={bizLogo}
                  alt="bizLogo"
                  className="w-11 h-11 rounded-full"
                  width={44}
                  height={44}
                />
              </>
            ) : (
              <>
                {isAdmin ? (
                  <BizLogo className="h-11 w-11" />
                ) : (
                  <Image
                    src={DP}
                    alt="bizLogo"
                    className="w-11 h-11 rounded-full"
                    width={44}
                    height={44}
                  />
                )}
              </>
            )}
            <div className="flex flex-col gap-y-3 mt-[9px]">
              <Typography className="font-semibold text-textColorGray900">
                {isAdmin
                  ? business?.name
                  : `${user?.first_name || ""} ${user?.last_name || ""}`}
              </Typography>
              <div className="flex flex-row gap-x-3">
                <div className="flex items-center justify-start">
                  <span
                    onClick={() => {
                      if (!isImageLoading) handleUploadClick();
                    }}
                    className="cursor-pointer px-[10px] py-2 border bg-pfOrange border-gray-300 rounded-full text-xs font-semibold shadow-sm hover:bg-gray-100 focus:outline-none"
                  >
                    {isImageLoading ? (
                      <CircularProgress className="text-white" size={24} />
                    ) : (
                      imageDesc
                    )}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    style={{ display: "none" }}
                  />
                </div>
                <button
                  className={classNames(
                    "hidden py-1 px-[10px] rounded-full font-semibold text-xs border border-otpBorder border-solid",
                    {
                      "bg-textInitialGrey text-textColorGray500 cursor-not-allowed":
                        !bizLogo,
                    }
                  )}
                  type="button"
                  onClick={handleRemoveImage}
                  disabled={!bizLogo}
                >
                  {isImageDeletingLoading ? (
                    <CircularProgress className="text-white" size={24} />
                  ) : (
                    `Remove ${isAdmin ? "logo" : "picture"}`
                  )}
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 w-[380px] sm:w-full flex flex-col gap-y-2">
            {isAdmin ? (
              <BDTextField
                name="business_name"
                control={control}
                className="rounded-full text-sm sm:text-base"
                placeholder="Company Name"
              />
            ) : (
              <div className="flex flex-row gap-x-3 sm:flex-col sm:gap-y-3">
                <BDTextField
                  name="last_name"
                  control={control}
                  className="rounded-full text-sm sm:text-base"
                  placeholder="Last Name"
                />
                <BDTextField
                  name="first_name"
                  control={control}
                  className="rounded-full text-sm sm:text-base"
                  placeholder="First Name"
                />
              </div>
            )}
            <BDTextField
              name="email"
              control={control}
              className="rounded-full text-sm sm:text-base"
              placeholder={isAdmin ? "Company email address" : "Email address"}
            />
            <BDTextField
              name="phone_no"
              control={control}
              className="rounded-full"
              placeholder={isAdmin ? "Company phone number" : "Phone number"}
              startAdornmentComponent={
                <CountryListModal
                  isForm
                  showDial
                  showFlag
                  alignDialog={alignDialog}
                  offset={offset}
                  searchPlaceholder="Search by country name"
                  textFieldProps={textFieldProps}
                  onSelect={onSelect}
                  value={selectedCountry}
                  dialogBodyClassName="!h-[300px]"
                  dialogWidth2={dialogWidth2}
                  dialogPosition={dialogPosition}
                />
              }
            />

      <Controller
          name="address"
          control={control}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <AddressField
              textFieldProps={{
                placeholder: isAdmin ? "Company address" : "Address",
                errorText: error?.message,
              }}
              // maxDialogWidth={500}
              maxHeight={250}
              value={value}
              isForm
              onSelect={(_, event) => {
                onChange(event?.name);
              }}
            />
          )}
        />
            {isAdmin && (
              <div className="flex flex-row gap-x-3 sm:flex-col sm:gap-y-3">
                <BDTextField
                  name="first_name"
                  control={control}
                  className="rounded-full text-sm sm:text-base"
                  placeholder="First Name"
                />
                <BDTextField
                  name="last_name"
                  control={control}
                  className="rounded-full text-sm sm:text-base"
                  placeholder="Last Name"
                />
              </div>
            )}
          </div>
          <PFButton
            className="mt-8 !h-10 px-10"
            type="submit"
            loading={isLoading}
          >
            Save changes
          </PFButton>
        </form>
      </div>
    </div>
  );
};

export default SettingsProfile;
