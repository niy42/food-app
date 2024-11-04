"use client";

import { PFBadge } from "@/components/PFBadge/pfBadge";
import { Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import Pantry from "@/assets/image/pantry.jpg";
import { PFButton } from "@/components/PFButton";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { PFDropdown } from "@/components/PFDropdown";
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { usePush } from "@/utils/usePush";
import { AuthRoutes } from "@/routes/auth.routes";

const CreatePantry = () => {
  const { handleNavigation } = usePush();

  const options = [
    {
      name: "Standard",
      value: "Standard",
    },
  ];

  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    horizontal: "left",
    vertical: "bottom",
  };

  const textFieldProps: PFTextFieldProps = {
    className: "!h-11",
    inputClasses: "!h-11",
  };

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex flex-row items-start justify-between">
        <div className="flex flex-col items-start basis-[55%] gap-y-2">
          <Typography className="!font-cormorant font-bold text-4xl">
            Create pantry
          </Typography>
          <Typography className="text-textColorGray500 text-sm font-medium">
            Select your company&apos;s pantry of meals. Team members would only
            able to select meals from the pantry you create
          </Typography>
        </div>
        <div className="flex flex-col items-start justify-end gap-y-[6px] basis-[28%] mt-2">
          <Typography className="text-textSecondaryGrey font-medium text-sm">
            Change preferred budget
          </Typography>
          <PFDropdown
            options={options}
            isForm
            alignDialog={alignDialog}
            textFieldProps={textFieldProps}
          />
        </div>
      </div>
      <div className="flex flex-row gap-x-3">
        <PFBadge className="py-1 px-4 rounded-[40px] bg-badgeSecondary text-sm font-medium">
          All meals
        </PFBadge>
        <PFBadge className="py-1 px-4 rounded-[40px] bg-textInitialGrey text-sm font-medium">
          Pastries
        </PFBadge>
        <PFBadge className="py-1 px-4 rounded-[40px] bg-textInitialGrey text-sm font-medium">
          Pasta
        </PFBadge>
      </div>
      <div className="w-full flex flex-wrap gap-3 overflow-y-auto h-[calc(100vh-360px)]">
        <div className="flex flex-col gap-y-2 basis-[23%]">
          <Image src={Pantry} alt="pantry-img" />
          <Typography className="font-medium text-sm">
            Grilled Salmon with Roasted vegetables
          </Typography>
          <Typography className="font-medium text-textColorGray500">
            5400
          </Typography>
        </div>

        <div className="flex flex-col gap-y-2 basis-[23%]">
          <Image
            src={Pantry}
            alt="pantry-img"
            objectFit="cover"
            objectPosition="center"
            className="w-full h-full object-cover rounded-3xl"
          />
          <Typography className="font-medium text-sm">
            Grilled Salmon with Roasted vegetables
          </Typography>
          <Typography className="font-medium text-textColorGray500">
            5400
          </Typography>
        </div>
        <div className="flex flex-col gap-y-2 basis-[23%]">
          <Image src={Pantry} alt="pantry-img" />
          <Typography className="font-medium text-sm">
            Grilled Salmon with Roasted vegetables
          </Typography>
          <Typography className="font-medium text-textColorGray500">
            5400
          </Typography>
        </div>
        <div className="flex flex-col gap-y-2 basis-[23%]">
          <Image src={Pantry} alt="pantry-img" />
          <Typography className="font-medium text-sm">
            Grilled Salmon with Roasted vegetables
          </Typography>
          <Typography className="font-medium text-textColorGray500">
            5400
          </Typography>
        </div>
        <div className="flex flex-col gap-y-2 basis-[23%]">
          <Image src={Pantry} alt="pantry-img" />
          <Typography className="font-medium text-sm">
            Grilled Salmon with Roasted vegetables
          </Typography>
          <Typography className="font-medium text-textColorGray500">
            5400
          </Typography>
        </div>
      </div>
      <div className="flex flex-row items-center justify-between text-sm">
        <Link
          href={AuthRoutes.inviteMembers}
          className="flex flex-row items-center justify-center"
        >
          <KeyboardBackspaceIcon className="mr-2" />
          Back
        </Link>
        <PFButton onClick={() => handleNavigation(AuthRoutes.reviewPantry)}>
          Review pantry (0)
        </PFButton>
      </div>
    </div>
  );
};

export default CreatePantry;
