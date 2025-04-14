"use client";

import { PFButton } from "@/components/PFButton";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import { Typography } from "@mui/material";
import React from "react";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";

const PaymentMethod = () => {
  const { handleNavigation } = usePush();

  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex flex-col gap-y-2">
        <Typography className="text-4xl font-bold !font-cormorant">
          Payment method
        </Typography>
        <Typography className="text-sm text-textColorGray500 font-medium">
          Let us know how you want to pay for your meals
        </Typography>
      </div>
      <div className="flex flex-col gap-y-3">
        <PFMenuItem
          className="!p-0 h-full"
          menuItemClassName="flex flex-row items-start gap-x-4 h-full border border-solid border-otpBorder rounded-lg"
          startItem={
            <div className="flex flex-col gap-y-2">
              <Typography className="text-2xl font-bold !font-cormorant">
                Pay now
              </Typography>
              <Typography className="text-sm text-textColorGray500 font-medium">
                With Pay now, this means that for every meal ordered, the party
                paying (company or team members) would pay as they order
                on-the-go.
              </Typography>
            </div>
          }
          endItem={
            <Typography className="w-5 h-5 rounded-full border border-solid border-otpBorder" />
          }
        />
        <PFMenuItem
          className="!p-0"
          menuItemClassName="flex flex-row items-start gap-x-4 h-full border border-solid border-otpBorder rounded-lg"
          startItem={
            <div className="flex flex-col gap-y-2">
              <Typography className="text-2xl font-bold !font-cormorant">
                Buy now, Pay Later
              </Typography>
              <Typography className="text-sm text-textColorGray500 font-medium">
                With Buy Now, Pay Later, this means that you would make your
                payments for every meal you ordered at the end of the month
              </Typography>
            </div>
          }
          endItem={
            <Typography className="w-5 h-5 rounded-full border border-solid border-otpBorder" />
          }
        />
        <PFButton
          className="mt-5 w-full"
          onClick={() => handleNavigation(AuthRoutes.paymentType)}
        >
          Continue
        </PFButton>
      </div>
      <div className="flex flex-row items-center justify-between text-sm mt-4">
        <Link
          href={AuthRoutes.reviewPantry}
          className="flex flex-row items-center justify-center"
        >
          <KeyboardBackspaceIcon className="mr-2" />
          Back
        </Link>
      </div>
    </div>
  );
};

export default PaymentMethod;
