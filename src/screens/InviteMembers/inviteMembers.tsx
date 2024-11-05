"use client";

import { PFButton } from "@/components/PFButton";
import { Box, Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React from "react";
import { PFTextArea } from "@/components/PFTextArea/pfTextArea";
import { usePush } from "@/utils/usePush";
import { AuthRoutes } from "@/routes/auth.routes";
import { MultipleSelectInput } from "@/components/MultipleSelectInput";

export const InviteMembers = () => {
  const { handleNavigation } = usePush();

  return (
    <div>
      <Typography className="!font-cormorant text-4xl font-bold">
        Invite team members
      </Typography>
      <Typography className="font-medium text-sm text-textColorGray500">
        Everyone is always welcome to enjoy great meals.
      </Typography>
      <Box className="mt-14">
        <form className="mt-8 flex flex-col gap-y-4">
          <MultipleSelectInput
            placeholder={`Enter team member emails and separate by pressing ‘Enter key’`}
            className="mb-10"
          />
          <PFButton
            className="mt-2 w-full"
            onClick={() => handleNavigation(AuthRoutes.subscription)}
          >
            Continue
          </PFButton>
        </form>
      </Box>
      <Typography className="w-full text-center text-textColorGray500 mt-5">
        <Link
          href={AuthRoutes.profileSetup}
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-3xl" />
          <span>Back</span>
        </Link>
      </Typography>
    </div>
  );
};
