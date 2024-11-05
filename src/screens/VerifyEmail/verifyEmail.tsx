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
import { useVerifyEmail } from "./hooks/useVerifyEmail";

export const VerifyEmail = () => {
  const { handleNavigation } = usePush();
  const { login } = useVerifyEmail();
  const userEmail = "drew@mail.com";

  return (
      <div>
        <Typography className="!font-cormorant text-2xl font-bold">
          {login && login === "true" ? "Reset Password" : "Verify Email"}
        </Typography>
        <Typography className="font-medium text-xs text-textColorGray500 mt-2">
          {login && login === "true"
            ? "An OTP has been sent to the email you provided to reset your password. Enter OTP here"
            : `We just sent a 6-digit OTP code to the email
        ${userEmail}, enter OTP to continue`}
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
            onClick={() =>
              handleNavigation(
                login && login === "true"
                  ? AuthRoutes.confirmPassword
                  : AuthRoutes.profileSetup
              )
            }
          >
            {login && login === "true" ? "Proceed" : "Confirm"}
          </PFButton>
        </form>
        <Typography className="w-full text-center text-textColorGray500 mt-5 text-xs">
          <Link
            href={
              login && login === "true"
                ? AuthRoutes.resetPassword
                : AuthRoutes.signup
            }
            className="font-bold text-textColor flex gap-2 items-center"
          >
            <KeyboardBackspaceIcon className="text-xs" />
            <span>Back {login && login === "true" ? "" : "to sign up"}</span>
          </Link>
        </Typography>
      </div>
  );
};
