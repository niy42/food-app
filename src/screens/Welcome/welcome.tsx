"use client"

import { PFButton } from "@/components/PFButton";
import { Box, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React from "react";
import { usePush } from "@/utils/usePush";
import { AuthRoutes } from "@/routes/auth.routes";

export const Welcome = () => {
  const { handleNavigation } = usePush();

  return (
    <div className="flex items-center h-full w-full">
      <Box className="w-full">
        <Typography className="!font-cormorant text-4xl font-bold mb-4">
          You are all set!
        </Typography>
        <Typography className="font-medium text-sm text-textColorGray500">
          Enjoy your meals the way you want.
        </Typography>
        <form className="mt-8 flex flex-col gap-y-4">
          <PFButton
            className="mt-2 w-full text-base font-jost font-semibold"
            onClick={() => handleNavigation(AuthRoutes.subscription)}
          >
            Explore PocketFood
          </PFButton>
        </form>
        <Typography className="w-full text-center text-textColorGray500 mt-5">
          <Link
            href={AuthRoutes.paymentType}
            className="font-bold text-textColor flex gap-2 items-center"
          >
            <KeyboardBackspaceIcon className="text-3xl" />
            <span>Back</span>
          </Link>
        </Typography>
      </Box>
    </div>
  );
};
