/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Typography } from "@mui/material";
import React from "react";
import Left from "@/assets/svg/chevron-left.svg";
import Facebook from "@/assets/svg/social-fb.svg";
import Linkedin from "@/assets/svg/social-in.svg";
import Instagram from "@/assets/svg/social-ig.svg";
import Tiktok from "@/assets/svg/social-tt.svg";
import Link from "next/link";

const MobileSetting = ({
  filteredFields,
}: {
  filteredFields: any;
}) => {
  console.log(filteredFields);
  return (
    <Box className="flex flex-col gap-y-6">
      <Box className="flex flex-col gap-y-2">
        <Box className="flex flex-row gap-x-2 items-center">
          <button className="rounded-full p-1 bg-white">
            <Left />
          </button>
          <Typography className="text-textColorGray500 !text-sm">
            Back
          </Typography>
        </Box>
        <Box className="flex flex-col">
          <Typography className="text-xl !font-cormorant font-bold">
            Settings
          </Typography>
          <Typography className="text-xs text-textColorGray500">
            Manage your settings
          </Typography>
        </Box>
      </Box>
      <Box className="flex flex-col gap-y-6">
        <Box className="bg-white rounded-lg p-3 flex flex-col gap-y-4">
          {filteredFields.map((item: any, index: number) => (
            <button
              key={index}
              className="flex flex-row gap-x-3 items-center px-4 py-3 text-textSecondaryGrey"
            >
              {item.icon}
              <Typography className="font-medium">{item.value}</Typography>
            </button>
          ))}
        </Box>
        <Box className="flex flex-col gap-y-4 bg-white rounded-lg px-[14px] pt-[10px] pb-5">
          <Typography className="text-lg font-medium text-textSecondaryGrey">
            Connect with us on socials
          </Typography>
          <Box className="flex flex-row gap-x-4">
            <Link href="https://www.facebook.com/TryPocketfood?mibextid=ZbWKwL">
              <Facebook className="h-8 w-8" />
            </Link>
            <Link href="https://www.tiktok.com/@pocketfood.io?_t=8rzIlQRcRNY&_r=1">
              <Tiktok className="h-8 w-8" />
            </Link>
            <Link href="https://www.instagram.com/pocketfood.io?igsh=Yzd3aHhxZWY1bGt3">
              <Instagram className="h-8 w-8" />
            </Link>
            <Link href="https://www.linkedin.com/company/pocketfood/">
              <Linkedin className="h-8 w-8" />
            </Link>
          </Box>
        </Box>
        <Typography className="text-lg font-medium text-textSecondaryGrey">
          &copy; Copyright 2025. Pocketfood Inc.
        </Typography>
      </Box>
    </Box>
  );
};

export default MobileSetting;
