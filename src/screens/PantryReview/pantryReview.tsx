"use client"

import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { Typography } from "@mui/material";
import React from "react";
import Review from "@/assets/image/meal-review.jpg";
import Delete from "@/assets/svg/trash-2.svg";
import Image from "next/image";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { PFButton } from "@/components/PFButton";
import { usePush } from "@/utils/usePush";
import { AuthRoutes } from "@/routes/auth.routes";

const PantryReview = () => {
  const { handleNavigation } = usePush();
  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex flex-col gap-y-3">
        <Typography className="text-4xl !font-cormorant font-bold">
          Review pantry
        </Typography>
        <Typography className="text-sm font-medium text-textColorGray500">
          Give a second glance at the list of meals you selected
        </Typography>
      </div>
      <div className="flex flex-col gap-y-3 h-[calc(100vh-300px)] overflow-y-auto">
        <PFMenuItem
          menuItemClassName="flex flex-row gap-x-4 border border-solid border-otpBorder rounded-lg"
          startItem={
            <Image
              src={Review}
              alt="review-img"
              className="w-[60px] h-[60px] object-cover rounded-sm"
            />
          }
          centerItem={
            <div className="flex flex-col gap-y-2 flex-1">
              <Typography className="text-2xl font-semibold !font-cormorant">
                Party Jollof with Chicken
              </Typography>
              <Typography className="font-medium text-textColorGray500">
                4000
              </Typography>
            </div>
          }
          endItem={<Delete className="text-trashRed" />}
          centerClassName="flex-1"
        />
        <PFMenuItem
          menuItemClassName="flex flex-row gap-x-4 border border-solid border-otpBorder rounded-lg"
          startItem={
            <Image
              src={Review}
              alt="review-img"
              className="w-[60px] h-[60px] object-cover rounded-sm"
            />
          }
          centerItem={
            <div className="flex flex-col gap-y-2 flex-1">
              <Typography className="text-2xl font-semibold !font-cormorant">
                Party Jollof with Chicken
              </Typography>
              <Typography className="font-medium text-textColorGray500">
                4000
              </Typography>
            </div>
          }
          endItem={<Delete className="text-trashRed" />}
          centerClassName="flex-1"
        />
        <PFMenuItem
          menuItemClassName="flex flex-row gap-x-4 border border-solid border-otpBorder rounded-lg"
          startItem={
            <Image
              src={Review}
              alt="review-img"
              className="w-[60px] h-[60px] object-cover rounded-sm"
            />
          }
          centerItem={
            <div className="flex flex-col gap-y-2 flex-1">
              <Typography className="text-2xl font-semibold !font-cormorant">
                Party Jollof with Chicken
              </Typography>
              <Typography className="font-medium text-textColorGray500">
                4000
              </Typography>
            </div>
          }
          endItem={<Delete className="text-trashRed" />}
          centerClassName="flex-1"
        />
        <PFMenuItem
          menuItemClassName="flex flex-row gap-x-4 border border-solid border-otpBorder rounded-lg"
          startItem={
            <Image
              src={Review}
              alt="review-img"
              className="w-[60px] h-[60px] object-cover rounded-sm"
            />
          }
          centerItem={
            <div className="flex flex-col gap-y-2 flex-1">
              <Typography className="text-2xl font-semibold !font-cormorant">
                Party Jollof with Chicken
              </Typography>
              <Typography className="font-medium text-textColorGray500">
                4000
              </Typography>
            </div>
          }
          endItem={<Delete className="text-trashRed" />}
          centerClassName="flex-1"
        />
        <PFMenuItem
          menuItemClassName="flex flex-row gap-x-4 border border-solid border-otpBorder rounded-lg"
          startItem={
            <Image
              src={Review}
              alt="review-img"
              className="w-[60px] h-[60px] object-cover rounded-sm"
            />
          }
          centerItem={
            <div className="flex flex-col gap-y-2 flex-1">
              <Typography className="text-2xl font-semibold !font-cormorant">
                Party Jollof with Chicken
              </Typography>
              <Typography className="font-medium text-textColorGray500">
                4000
              </Typography>
            </div>
          }
          endItem={<Delete className="text-trashRed" />}
          centerClassName="flex-1"
        />
        <PFMenuItem
          menuItemClassName="flex flex-row gap-x-4 border border-solid border-otpBorder rounded-lg"
          startItem={
            <Image
              src={Review}
              alt="review-img"
              className="w-[60px] h-[60px] object-cover rounded-sm"
            />
          }
          centerItem={
            <div className="flex flex-col gap-y-2 flex-1">
              <Typography className="text-2xl font-semibold !font-cormorant">
                Party Jollof with Chicken
              </Typography>
              <Typography className="font-medium text-textColorGray500">
                4000
              </Typography>
            </div>
          }
          endItem={<Delete className="text-trashRed" />}
          centerClassName="flex-1"
        />
      </div>
      <div className="flex flex-row items-center justify-between text-sm">
        <Link
          href={AuthRoutes.createPantry}
          className="flex flex-row items-center justify-center"
        >
          <KeyboardBackspaceIcon className="mr-2" />
          Back
        </Link>
        <PFButton onClick={() => handleNavigation(AuthRoutes.deliveryDetails)}>
          Continue
        </PFButton>
      </div>
    </div>
  );
};

export default PantryReview;
