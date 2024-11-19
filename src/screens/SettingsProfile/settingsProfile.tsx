"use client";

// import { PFAvatarVisual } from "@/components/PFAvatarVisual";
import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Typography } from "@mui/material";
import React from "react";
import Logo from "@/assets/svg/companyLogo.svg";
import { CountryListModal } from "@/components/CountryListModal";
import useSettingsProfile from "./hooks/useSettingsProfile";

const SettingsProfile = () => {
  const { alignDialog, offset, onSelect, textFieldProps, selectedCountry } =
    useSettingsProfile();
    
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
          <div className="flex flex-row gap-x-3">
            <Logo className="h-11 w-11" />
            <div className="flex flex-col gap-y-3 mt-[9px]">
              <Typography className="font-semibold text-textColorGray900">
                FlipCoin Inc.
              </Typography>
              <div className="flex flex-row gap-x-3">
                <button className="py-1 px-[10px] rounded-full bg-pfOrange font-semibold text-xs">
                  Change logo
                </button>
                <button className="py-1 px-[10px] rounded-full font-semibold text-xs border border-otpBorder border-solid">
                  Remove logo
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 w-[380px] flex flex-col gap-y-2">
            <PFTextField />
            <PFTextField />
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
            <PFTextField />
            <div className="flex flex-row gap-x-3">
              <PFTextField />
              <PFTextField />
            </div>
          </div>
          <PFButton className="mt-8 !h-10 w-[145px]">Save changes</PFButton>
        </form>
      </div>
    </div>
  );
};

export default SettingsProfile;
