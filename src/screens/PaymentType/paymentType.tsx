"use client";

import { PFButton } from "@/components/PFButton";
import { Box, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React from "react";
import { PFMenuItem } from "@/components/PFMenuItem/pfMenuItem";
import Radio from "@mui/material/Radio";
import { usePush } from "@/utils/usePush";
import { AuthRoutes } from "@/routes/auth.routes";

export const PaymentType = () => {
  const { handleNavigation } = usePush();

  return (
    <div>
      <Typography className="!font-cormorant text-4xl font-bold mb-4">
        Payment type
      </Typography>
      <Typography className="font-medium text-sm text-textColorGray500">
        Who is paying and how is payment handled
      </Typography>
      <Box className="mt-14">
        <form className="mt-8 flex flex-col gap-y-4">
          <Box className="mb-3 flex flex-col gap-y-4">
            <PFMenuItem
              menuItemClassName="flex gap-2 justify-between items-center text-textColor w-full rounded-lg p-4 border-solid border-2 border-textColorGray500"
              startItem={
                <Box className="flex flex-col gap-1 ">
                  <Typography className=" text-xl font-semibold text-textColor font-jost ">
                    Split payment
                  </Typography>
                  <Typography className="text-textColorGray500 text-sm font-medium">
                    Payments are split between management and team members at a
                    specific percentage
                  </Typography>
                </Box>
              }
              endItem={<Radio />}
              endClassName="self-start"
            />
            <PFMenuItem
              menuItemClassName="flex gap-2 justify-between items-center text-textColor w-full rounded-lg p-4 border-solid border-2 border-textColorGray500"
              startItem={
                <Box className="flex flex-col gap-1 ">
                  <Typography className=" text-xl font-semibold text-textColor font-jost">
                    Solo payment
                  </Typography>
                  <Typography className="text-textColorGray500 text-sm font-medium">
                    A single party (management or team members) would be fully
                    (100%) responsible for payments
                  </Typography>
                </Box>
              }
              endItem={<Radio />}
              endClassName="self-start"
            />
          </Box>
          <PFButton
            className="mt-2 w-full"
            onClick={() => handleNavigation(AuthRoutes.createPantry)}
          >
            Continue
          </PFButton>
        </form>
      </Box>
      <Typography className="w-full text-center text-textColorGray500 mt-5">
        <Link
          href="#"
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-3xl" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};
