"use client";

import { PFButton } from "@/components/PFButton";
import { PFCountDown } from "@/components/PFCountDown";
import { PFOtpInput } from "@/components/PFOtpInput";
import { Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React from "react";
import { AuthRoutes } from "@/routes/auth.routes";
import useVerifyEmail from "./hooks/useVerifyEmail";
import { appendQueryParams } from "@/utils/utils";

export const VerifyEmail = () => {
  const { email, onChange, confirmOtp, isLoading, onResend, role } =
    useVerifyEmail();

  return (
    <div>
      <Typography className="!font-cormorant text-2xl font-bold">
        Verify Email
      </Typography>
      <Typography className="font-medium text-xs text-textColorGray500 mt-2">
        {`We just sent a 6-digit OTP code to the email
        ${email}, enter OTP to continue`}
      </Typography>
      <form className="mt-8 flex flex-col gap-y-4">
        <PFOtpInput className="flex-1" onChange={onChange} />
        <PFCountDown
          duration={60}
          countDownClassName="text-left"
          resendClassName="text-right text-orange"
          countdownText="left"
          onResend={onResend}
        />
        <PFButton
          className="mt-2 w-full"
          onClick={confirmOtp}
          loading={isLoading}
        >
          Confirm
        </PFButton>
      </form>
      <Typography className="w-full text-center text-textColorGray500 mt-6 text-xs">
        <Link
          href={appendQueryParams(AuthRoutes.signup, { role })}
          className="font-bold text-textColor flex gap-2 items-center"
        >
          <KeyboardBackspaceIcon className="text-xs" />
          <span>Back to sign up</span>
        </Link>
      </Typography>
    </div>
  );
};
