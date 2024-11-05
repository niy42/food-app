"use client";

import { PFButton } from "@/components/PFButton";
import CompanyLogoIcon from "@/assets/svg/companyLogo.svg";
import { Box, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React from "react";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Select, MenuItem } from "@mui/material";
import { usePush } from "@/utils/usePush";
import { AuthRoutes } from "@/routes/auth.routes";

const CustomCountryCodeDropdown = () => (
  <Select
    defaultValue="+234"
    variant="standard"
    disableUnderline
    sx={{ marginRight: 1 }}
  >
    <MenuItem value="+1">+1 (US)</MenuItem>
    <MenuItem value="+44">+44 (UK)</MenuItem>
    <MenuItem value="+234">+234 (NG)</MenuItem>
  </Select>
);

export const ProfileSetup = () => {
  const { handleNavigation } = usePush();

  return (
    <div className="overflow-y-auto h-[calc(100vh-200px)]">
      <Typography className="!font-cormorant text-4xl font-bold">
        Profile setup
      </Typography>
      <Typography className="font-medium text-sm text-textColorGray500">
        Fill in the fields to get your company profile looking great. <br />
      </Typography>
      <Box className="mt-14">
        <Box className="flex gap-4 font-jost ">
          <CompanyLogoIcon className="w-16 h-16" />
          <Box className="flex flex-col gap-3">
            <Typography className="text-textColorGray900 text-xl font-semibold">
              Upload your company logo
            </Typography>
            <span className="text-textColorGray500 text-sm font-normal ">
              Max size should be 5MB
            </span>
            <PFButton className="bg-transparent text-textColorGray900 font-semibold border-solid border-2 border-textColorGray500 w-fit ">
              Upload logo
            </PFButton>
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
          startAdornmentComponent={<CustomCountryCodeDropdown />}
        />
        <PFButton
          className="mt-2 w-full"
          onClick={() => handleNavigation(AuthRoutes.inviteMembers)}
        >
          Continue
        </PFButton>
      </form>
      <Typography className="w-full text-center text-textColorGray500 mt-5">
        <Link
          href={AuthRoutes.verifyEmail}
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-3xl" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};
