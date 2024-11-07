"use client";

import { PFButton } from "@/components/PFButton";
import { PFTextField } from "@/components/PFTextField/pfTextField";
import { Typography } from "@mui/material";
import React from "react";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";

const ConfirmPassword = () => {
  const { handleNavigation } = usePush();

  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex flex-col gap-y-3">
        <Typography className="text-2xl !font-cormorant font-bold">
          Reset password
        </Typography>
        <Typography className="text-xs font-medium text-textColorGray500">
          Enter your new password and confirm to reset.
        </Typography>
      </div>
      <div className="flex flex-col gap-y-8 mt-6">
        <div className="flex flex-col gap-y-4">
          <PFTextField placeholder="Enter new password" type="password" />
          <PFTextField placeholder="Confirm password" type="password" />
        </div>
        <PFButton
          className="w-full font-semibold"
          onClick={() => handleNavigation(AuthRoutes.login)}
        >
          Proceed
        </PFButton>
        <div className="flex flex-row items-center justify-between text-sm font-semibold">
          <Link
            href={`${AuthRoutes.verifyPasswordEmail}`}
            className="flex flex-row items-center justify-center"
          >
            <KeyboardBackspaceIcon className="mr-2 text-sm font-semibold" />
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPassword;
