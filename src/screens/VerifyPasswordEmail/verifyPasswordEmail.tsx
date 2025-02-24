/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFButton } from "@/components/PFButton";
import { PFCountDown } from "@/components/PFCountDown";
import { PFOtpInput } from "@/components/PFOtpInput";
import { Typography } from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import Link from "next/link";
import React, { useState } from "react";
import { AuthRoutes } from "@/routes/auth.routes";
import { usePush } from "@/utils/usePush";
import { useToast } from "@/utils/useToast";
import { resendOtp, verifyPasswordReset } from "@/service/admin.auth.service";
import { useSearchParams } from "next/navigation";
import { appendQueryParams } from "@/utils/utils";

export const VerifyPasswordEmail = () => {
  const { successToast, errorToast } = useToast();
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { handleNavigation } = usePush();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const onChange = (code: string) => {
    setOtp(code);
  };

  const confirmOtp = async () => {
    setIsLoading(true);
    try {
      const reqData = {
        email,
        otp,
      };
      await verifyPasswordReset(reqData);
      successToast("Password Reset!");
      const link = appendQueryParams(AuthRoutes.confirmPassword, {
        email: btoa(email),
        code: btoa(otp),
      });
      handleNavigation(link);
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  const onResend = async () => {
    try {
      await resendOtp();
    } catch (error) {
      console.log(error);
    }
  };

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
        <PFOtpInput onChange={onChange} />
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
