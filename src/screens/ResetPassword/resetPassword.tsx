"use client"

import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Typography } from "@mui/material";
import React from "react";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";

const ResetPassword = () => {
  const { handleNavigation } = usePush();
  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex flex-col gap-y-3">
        <Typography className="text-4xl !font-cormorant font-bold">
          Reset password
        </Typography>
        <Typography className="text-sm font-medium text-textColorGray500">
          Forgot your password? No worries we can help you recover it Provide
          the email you used to create the account
        </Typography>
      </div>
      <div className="flex flex-col gap-y-8 mt-6">
        <PFTextField placeholder="Company email address" />
        <PFButton
          className="w-full font-semibold"
          onClick={() => handleNavigation(AuthRoutes.verifyEmail)}
        >
          Proceed
        </PFButton>
        <div className="flex flex-row items-center justify-between text-sm">
          <Link
            href={AuthRoutes.login}
            className="flex flex-row items-center justify-center"
          >
            <KeyboardBackspaceIcon className="mr-2" />
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
