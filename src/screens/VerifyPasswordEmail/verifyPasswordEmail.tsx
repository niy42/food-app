"use client";

import { PFButton } from "@/components/PFButton";
import { PFCountDown } from "@/components/PFCountDown";
import { PFOtpInput } from "@/components/PFOtpInput";
import { Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React from "react";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";

export const VerifyPasswordEmail = () => {
  const { handleNavigation } = usePush();

  return (
    <div>
      <Typography className="!font-cormorant text-2xl font-bold">
        Reset password
      </Typography>
      <Typography className="font-medium text-xs text-textColorGray500 mt-2">
        An OTP has been sent to the email you provided to reset your password.
        Enter OTP here
      </Typography>
      <form className="mt-8 flex flex-col gap-y-4">
        <PFOtpInput />
        <PFCountDown
          duration={60}
          countDownClassName="text-left"
          resendClassName="text-right text-orange"
          countdownText="left"
        />
        <PFButton
          className="mt-2 w-full"
          onClick={() => handleNavigation(AuthRoutes.confirmPassword)}
        >
          Proceed
        </PFButton>
      </form>
      <Typography className="w-full text-center text-textColorGray500 mt-5 text-xs">
        <Link
          href={AuthRoutes.resetPassword}
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-xs font-bold" />
          <span>Back </span>
        </Link>
      </Typography>
    </div>
  );
};
